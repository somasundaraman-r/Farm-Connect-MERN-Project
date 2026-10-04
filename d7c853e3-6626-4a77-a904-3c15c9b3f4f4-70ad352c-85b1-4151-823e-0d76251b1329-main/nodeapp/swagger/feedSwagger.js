/**
 * @swagger
 * components:
 *   schemas:
 *     Feed:
 *       type: object
 *       required:
 *         - feedName
 *         - type
 *         - description
 *         - unit
 *         - pricePerUnit
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated id of the feed.
 *         feedName:
 *           type: string
 *           example: "Premium Cow Feed"
 *         type:
 *           type: string
 *           example: "Cattle Fodder"
 *         description:
 *           type: string
 *           example: "High-protein feed for dairy cows."
 *         unit:
 *           type: string
 *           example: "kg"
 *         pricePerUnit:
 *           type: number
 *           format: double
 *           description: Price per unit of the feed.
 *           example: 25.50
 *
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * tags:
 *   name: Feed
 *   description: API for managing animal feeds
 */

/**
 * @swagger
 * /api/v1/feed/getAllFeeds:
 *   get:
 *     summary: Retrieve a list of all feeds
 *     tags: [Feed]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of feeds.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Feed'
 *       500:
 *         description: Server error.
 */

/**
 * @swagger
 * /api/v1/feed/getFeedById/{id}:
 *   get:
 *     summary: Get a single feed by its ID
 *     tags: [Feed]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the feed to retrieve.
 *     responses:
 *       200:
 *         description: Feed data.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Feed'
 *       404:
 *         description: Cannot find any feed with the specified ID.
 *       500:
 *         description: Server error.
 */

/**
 * @swagger
 * /api/v1/feed/addFeed:
 *   post:
 *     summary: Add a new feed
 *     tags: [Feed]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Feed'
 *     responses:
 *       200:
 *         description: Feed added successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Feed Added Successfully"
 *       500:
 *         description: Server error.
 */

/**
 * @swagger
 * /api/v1/feed/updateFeed/{id}:
 *   put:
 *     summary: Update an existing feed
 *     tags: [Feed]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the feed to update.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Feed'
 *     responses:
 *       200:
 *         description: Feed updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Feed Updated Successfully"
 *       404:
 *         description: Cannot find any feed with the specified ID.
 *       500:
 *         description: Server error.
 */

/**
 * @swagger
 * /api/v1/feed/deleteFeed/{id}:
 *   delete:
 *     summary: Delete a feed
 *     tags: [Feed]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the feed to delete.
 *     responses:
 *       200:
 *         description: Feed deleted successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Feed Deleted Successfully"
 *       404:
 *         description: Cannot find any feed with the specified ID.
 *       500:
 *         description: Server error.
 */