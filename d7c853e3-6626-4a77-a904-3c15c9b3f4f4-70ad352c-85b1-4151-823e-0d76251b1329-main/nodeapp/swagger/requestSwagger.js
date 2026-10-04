/**
 * @swagger
 * components:
 *   schemas:
 *     Request:
 *       type: object
 *       required:
 *         - feedId
 *         - userId
 *         - livestockId
 *         - quantity
 *         - status
 *         - requestDate
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated ID of the request
 *           readOnly: true
 *         feedId:
 *           type: string
 *           description: The ID of the requested feed item
 *           example: "60c72b2f9b1e8b001c8e4d2c"
 *         userId:
 *           type: string
 *           description: The ID of the user making the request
 *           example: "60c72b2f9b1e8b001c8e4d2a"
 *         livestockId:
 *           type: string
 *           description: The ID of the livestock associated with this request
 *           example: "60c72b2f9b1e8b001c8e4d2b"
 *         quantity:
 *           type: number
 *           description: The quantity of feed requested
 *           example: 50
 *         status:
 *           type: string
 *           description: The current status of the request
 *           example: "pending"
 *         requestDate:
 *           type: string
 *           format: date-time
 *           description: The date and time the request was made
 *           example: "2023-10-27T10:30:00Z"
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * tags:
 *   name: Requests
 *   description: API for managing feed requests for livestock
 */

/**
 * @swagger
 * /api/v1/request/getAllRequest:
 *   get:
 *     summary: Retrieve a list of all requests
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of requests, with populated feed, livestock, and user data.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Request'
 *       500:
 *         description: Server error
 *
 * /api/v1/request/getRequestById/{id}:
 *   get:
 *     summary: Get a request by its ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the request to retrieve
 *         example: "60c72b2f9b1e8b001c8e4d2d"
 *     responses:
 *       200:
 *         description: Details of the request, with populated feed and livestock data.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Request'
 *       404:
 *         description: Request not found
 *       500:
 *         description: Server error
 *
 * /api/v1/request/getRequestByUserId/{userId}:
 *   get:
 *     summary: Get all requests made by a specific user
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the user whose requests to retrieve
 *         example: "60c72b2f9b1e8b001c8e4d2a"
 *     responses:
 *       200:
 *         description: A list of requests by the specified user.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Request'
 *       404:
 *         description: No requests found for the specified user ID
 *       500:
 *         description: Server error
 *
 * /api/v1/request/addRequest:
 *   post:
 *     summary: Create a new feed request
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Request'
 *     responses:
 *       200:
 *         description: Request Added Successfully
 *       500:
 *         description: Server error
 *
 * /api/v1/request/updateRequest/{id}:
 *   put:
 *     summary: Update a request by its ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the request to update
 *         example: "60c72b2f9b1e8b001c8e4d2d"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Request'
 *     responses:
 *       200:
 *         description: Request Updated Successfully
 *       404:
 *         description: Request not found
 *       500:
 *         description: Server error
 *
 * /api/v1/request/deleteRequest/{id}:
 *   delete:
 *     summary: Delete a request by its ID
 *     tags: [Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the request to delete
 *         example: "60c72b2f9b1e8b001c8e4d2d"
 *     responses:
 *       200:
 *         description: Request Deleted Successfully
 *       404:
 *         description: Request not found
 *       500:
 *         description: Server error
 */