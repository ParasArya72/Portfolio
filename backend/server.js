const express = require("express");
const cloudinary = require("cloudinary").v2;
const cors = require("cors");
const path = require("path");
require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const app = express();

app.use(cors());
app.use(express.json());

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Fetch ALL uploaded videos
async function getAllVideos() {
  const allAssets = [];
  let nextCursor = null;

  do {
    const result = await cloudinary.api.resources({
      resource_type: "video",
      type: "upload",
      max_results: 100,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });

    allAssets.push(...(result.resources || []));
    nextCursor = result.next_cursor || null;

  } while (nextCursor);

  console.log("Videos found:", allAssets.length);

  return allAssets;
}

const GRAPHICS_ROOT_FOLDER =
  process.env.CLOUDINARY_GRAPHICS_FOLDER || "portfolio/graphics";

// Fetch ALL client subfolders inside Graphics folder
async function getGraphicsClientFolders() {
  const result = await cloudinary.api.sub_folders(GRAPHICS_ROOT_FOLDER);
  const folders = result.folders || [];

  const foldersWithPreview = await Promise.all(
    folders.map(async (folder) => {
      let cover = null;
      try {
        const previewRes = await cloudinary.api.resources_by_asset_folder(
          folder.path,
          {
            resource_type: "image",
            max_results: 1,
          }
        );
        const firstAsset = (previewRes.resources || [])[0];
        if (firstAsset) {
          cover = cloudinary.url(firstAsset.public_id, {
            resource_type: "image",
            secure: true,
            transformation: [
              { width: 800, crop: "limit" },
              { quality: "auto", fetch_format: "auto" },
            ],
          });
        }
      } catch (err) {
        console.warn(
          `Could not fetch preview for ${folder.path}:`,
          err?.message || err
        );
      }

      return {
        id: folder.external_id || folder.path,
        name: folder.name,
        path: folder.path,
        cover,
      };
    })
  );

  return foldersWithPreview;
}

// Fetch ALL images directly inside a selected client folder (newest first)
async function getClientGraphics(folderPath) {
  const allAssets = [];
  let nextCursor = null;

  do {
    const result = await cloudinary.api.resources_by_asset_folder(folderPath, {
      resource_type: "image",
      max_results: 100,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });

    allAssets.push(...(result.resources || []));
    nextCursor = result.next_cursor || null;
  } while (nextCursor);

  // Sort by newest upload date first
  allAssets.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return allAssets.map((asset) => {
    const thumbnail = cloudinary.url(asset.public_id, {
      resource_type: "image",
      secure: true,
      transformation: [
        { width: 900, crop: "limit" },
        { quality: "auto", fetch_format: "auto" },
      ],
    });

    return {
      id: asset.asset_id,
      title: formatTitle(asset.display_name || asset.public_id),
      width: asset.width,
      height: asset.height,
      createdAt: asset.created_at,
      thumbnail,
      mediaSrc: asset.secure_url,
      publicId: asset.public_id,
    };
  });
}

// Detect aspect ratio
function detectAspect(width, height) {
  if (!width || !height) return "other";

  const ratio = width / height;

  if (Math.abs(ratio - 9 / 16) < 0.07) {
    return "9/16";
  }

  if (Math.abs(ratio - 16 / 9) < 0.18) {
    return "16/9";
  }

  return "other";
}

// Format video title
function formatTitle(publicId) {
  return publicId
    .split("/")
    .pop()
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, char => char.toUpperCase());
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend is running!",
  });
});

// Main Creative Works API (videos)
app.get("/api/creative-works", async (req, res) => {
  try {
    const videos = await getAllVideos();

    const works = videos.map((asset) => {
      const aspect = detectAspect(
        asset.width,
        asset.height
      );

      // Automatic thumbnail generation
      const thumbnail = cloudinary.url(asset.public_id, {
        resource_type: "video",
        format: "jpg",
        secure: true,
        transformation: [
          {
            width: 700,
            crop: "limit",
          },
          {
            quality: "auto",
          },
        ],
      });

      return {
        id: asset.asset_id,
        title: formatTitle(
          asset.display_name || asset.public_id
        ),

        description: "Creative video portfolio project.",

        category: "video",
        type: "video",

        aspect,

        tag:
          aspect === "9/16"
            ? "Vertical Reel • 9:16"
            : aspect === "16/9"
            ? "Landscape Video • 16:9"
            : "Other Format",

        width: asset.width,
        height: asset.height,

        thumbnail,
        mediaSrc: asset.secure_url,
        publicId: asset.public_id,

        tools: [],
      };
    });

    res.set("Cache-Control", "no-store");

    res.json({
      success: true,
      total: works.length,
      works,
    });

  } catch (error) {
    console.error("Cloudinary API Error:", error);

    res.status(500).json({
      success: false,
      message: "Could not fetch Cloudinary videos.",
    });
  }
});

// Level 1: Dynamic client folders inside Graphics
app.get("/api/graphics/folders", async (req, res) => {
  try {
    const folders = await getGraphicsClientFolders();

    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      total: folders.length,
      folders,
    });
  } catch (error) {
    console.error("Cloudinary Graphics Folders Error:", error);
    res.status(500).json({
      success: false,
      message: "Could not fetch graphic client folders.",
    });
  }
});

// Level 2: Images inside a specific client folder
app.get("/api/graphics/images", async (req, res) => {
  try {
    const requestedFolder = String(req.query.folder || "").trim();
    if (
      !requestedFolder ||
      requestedFolder.includes("..") ||
      !requestedFolder.startsWith(`${GRAPHICS_ROOT_FOLDER}/`)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid client folder path.",
      });
    }

    const images = await getClientGraphics(requestedFolder);

    res.set("Cache-Control", "no-store");
    res.json({
      success: true,
      folder: requestedFolder,
      total: images.length,
      images,
    });
  } catch (error) {
    console.error("Cloudinary Client Graphics Error:", error);
    res.status(500).json({
      success: false,
      message: "Could not fetch client graphic images.",
    });
  }
});

// Serve production React build
const DIST_DIR = path.resolve(__dirname, "..", "dist");
app.use(express.static(DIST_DIR));

// SPA fallback for React frontend routes (Express 5 syntax)
app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({
      success: false,
      message: "API route not found.",
    });
  }
  return res.sendFile(path.join(DIST_DIR, "index.html"));
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});