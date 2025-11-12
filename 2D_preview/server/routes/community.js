const express = require("express");
const { ForumPost, Event, GalleryItem } = require("../models/Community");
const { UserActivity } = require("../models/Analytics");
const router = express.Router();

// ===== FORUM ROUTES =====

// @route   GET /api/community/forum
// @desc    Get forum posts
router.get("/forum", async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;

    let query = {};
    if (category) query.category = category;

    const posts = await ForumPost.find(query)
      .populate(
        "author",
        "username profile.firstName profile.lastName profile.avatar"
      )
      .populate("attachedBuild", "name")
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await ForumPost.countDocuments(query);

    res.json({
      success: true,
      data: {
        posts,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching forum posts:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_FORUM_FAILED",
        message: "Failed to fetch forum posts",
      },
    });
  }
});

// @route   POST /api/community/forum
// @desc    Create a forum post
router.post("/forum", async (req, res) => {
  try {
    const { title, content, category, tags, authorId, attachedBuildId } =
      req.body;

    const post = new ForumPost({
      title,
      content,
      author: authorId,
      category,
      tags: tags || [],
      attachedBuild: attachedBuildId || null,
    });

    await post.save();
    await post.populate(
      "author",
      "username profile.firstName profile.lastName profile.avatar"
    );

    // Log activity
    await UserActivity.create({
      user: authorId,
      action: "forum_post_created",
      details: {
        postId: post._id,
        category,
        title,
      },
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error("Error creating forum post:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "CREATE_POST_FAILED",
        message: "Failed to create forum post",
      },
    });
  }
});

// ===== EVENTS ROUTES =====

// @route   GET /api/community/events
// @desc    Get events
router.get("/events", async (req, res) => {
  try {
    const { type, status = "upcoming", page = 1, limit = 10 } = req.query;

    let query = { status };
    if (type) query.type = type;

    const events = await Event.find(query)
      .populate("organizer", "username profile.firstName profile.lastName")
      .populate(
        "participants.user",
        "username profile.firstName profile.lastName"
      )
      .sort({ "dateTime.start": 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments(query);

    res.json({
      success: true,
      data: {
        events,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_EVENTS_FAILED",
        message: "Failed to fetch events",
      },
    });
  }
});

// @route   POST /api/community/events/:eventId/join
// @desc    Join an event
router.post("/events/:eventId/join", async (req, res) => {
  try {
    const { eventId } = req.params;
    const { userId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        error: {
          code: "EVENT_NOT_FOUND",
          message: "Event not found",
        },
      });
    }

    // Check if user already joined
    const existingParticipant = event.participants.find(
      (p) => p.user.toString() === userId
    );

    if (existingParticipant) {
      return res.status(400).json({
        success: false,
        error: {
          code: "ALREADY_JOINED",
          message: "User has already joined this event",
        },
      });
    }

    // Check capacity
    if (event.capacity && event.participants.length >= event.capacity) {
      return res.status(400).json({
        success: false,
        error: {
          code: "EVENT_FULL",
          message: "Event has reached maximum capacity",
        },
      });
    }

    // Add participant
    event.participants.push({
      user: userId,
      status: "registered",
    });

    await event.save();

    // Log activity
    await UserActivity.create({
      user: userId,
      action: "event_joined",
      details: {
        eventId,
        eventTitle: event.title,
      },
    });

    res.json({
      success: true,
      data: {
        message: "Successfully joined event",
        event,
      },
    });
  } catch (error) {
    console.error("Error joining event:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "JOIN_EVENT_FAILED",
        message: "Failed to join event",
      },
    });
  }
});

// ===== GALLERY ROUTES =====

// @route   GET /api/community/gallery
// @desc    Get gallery items
router.get("/gallery", async (req, res) => {
  try {
    const { type, featured, page = 1, limit = 12 } = req.query;

    let query = {};
    if (type) query.type = type;
    if (featured) query.featured = featured === "true";

    const items = await GalleryItem.find(query)
      .populate(
        "author",
        "username profile.firstName profile.lastName profile.avatar"
      )
      .populate("content.build", "name")
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await GalleryItem.countDocuments(query);

    res.json({
      success: true,
      data: {
        items,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching gallery items:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_GALLERY_FAILED",
        message: "Failed to fetch gallery items",
      },
    });
  }
});

// @route   POST /api/community/gallery
// @desc    Upload gallery item
router.post("/gallery", async (req, res) => {
  try {
    const { title, description, type, content, tags, authorId } = req.body;

    const item = new GalleryItem({
      title,
      description,
      author: authorId,
      type,
      content,
      tags: tags || [],
    });

    await item.save();
    await item.populate(
      "author",
      "username profile.firstName profile.lastName profile.avatar"
    );

    // Log activity
    await UserActivity.create({
      user: authorId,
      action: "gallery_item_uploaded",
      details: {
        itemId: item._id,
        type,
        title,
      },
    });

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error("Error uploading gallery item:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "UPLOAD_GALLERY_FAILED",
        message: "Failed to upload gallery item",
      },
    });
  }
});

module.exports = router;
