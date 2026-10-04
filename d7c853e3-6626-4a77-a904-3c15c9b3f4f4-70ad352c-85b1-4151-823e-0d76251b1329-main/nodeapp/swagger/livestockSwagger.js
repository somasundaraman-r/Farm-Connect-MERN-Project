/**
 * @swagger
 * components:
 *   schemas:
 *     Livestock:
 *       type: object
 *       required:
 *         - name
 *         - species
 *         - age
 *         - breed
 *         - healthCondition
 *         - location
 *         - vaccinationStatus
 *         - attachment
 *         - userId
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated ID of the livestock
 *           readOnly: true
 *         name:
 *           type: string
 *           description: The name of the livestock
 *           example: "Bessie"
 *         species:
 *           type: string
 *           description: The species of the livestock (e.g., "Cow", "Chicken")
 *           example: "Cow"
 *         age:
 *           type: number
 *           description: The age of the livestock in years
 *           example: 3
 *         breed:
 *           type: string
 *           description: The breed of the livestock
 *           example: "Holstein"
 *         healthCondition:
 *           type: string
 *           description: The current health status of the livestock
 *           example: "Healthy"
 *         location:
 *           type: string
 *           description: The current location or pen of the livestock
 *           example: "Barn 3, Pen A"
 *         vaccinationStatus:
 *           type: string
 *           description: The vaccination status (e.g., "Vaccinated", "Not Vaccinated")
 *           example: "Vaccinated"
 *         attachment:
 *           type: string
 *           description: URL or path to an image/document related to the livestock
 *           example: "https://example.com/images/bessie.jpg"
 *         userId:
 *           type: string
 *           description: The ID of the user who owns this livestock
 *           example: "60c72b2f9b1e8b001c8e4d2a"
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * tags:
 *   name: Livestock
 *   description: API for managing livestock records
 */

/**
 * @swagger
 * /api/v1/livestock/addLivestock:
 *   post:
 *     summary: Create a new livestock record
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Livestock'
 *     responses:
 *       200:
 *         description: Livestock Added Successfully
 *       500:
 *         description: Server error
 *
 * /api/v1/livestock/getAllLivestock:
 *   get:
 *     summary: Retrieve a list of all livestock for the authenticated user
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of livestock.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Livestock'
 *       500:
 *         description: Server error
 *
 * /api/v1/livestock/getLivestockById/{id}:
 *   get:
 *     summary: Get a specific livestock record by its ID
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the livestock to retrieve
 *     responses:
 *       200:
 *         description: Details of the livestock.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Livestock'
 *       404:
 *         description: Livestock not found
 *       500:
 *         description: Server error
 *
 * /api/v1/livestock/getLivestockByUserId/{id}:
 *   post:
 *     summary: Search for livestock by user ID and species
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the user whose livestock to search
 *         example: "60c72b2f9b1e8b001c8e4d2a"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               searchValue:
 *                 type: string
 *                 description: The species to search for (e.g., "Cow", "chicken"). The search is case-insensitive.
 *                 example: "cow"
 *     responses:
 *       200:
 *         description: A list of livestock matching the user ID and species search.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Livestock'
 *       500:
 *         description: Server error
 *
 * /api/v1/livestock/updateLivestock/{id}:
 *   put:
 *     summary: Update a livestock record by ID
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the livestock to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Livestock'
 *     responses:
 *       200:
 *         description: Livestock Updated Successfully
 *       404:
 *         description: Livestock not found
 *       500:
 *         description: Server error
 *
 * /api/v1/livestock/deleteLivestock/{id}:
 *   delete:
 *     summary: Delete a livestock record by ID
 *     tags: [Livestock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the livestock to delete
 *     responses:
 *       200:
 *         description: Livestock Deleted Successfully
 *       404:
 *         description: Livestock not found
 *       500:
 *         description: Server error
 */