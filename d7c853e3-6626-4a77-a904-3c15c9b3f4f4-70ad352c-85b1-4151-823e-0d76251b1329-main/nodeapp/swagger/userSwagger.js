/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - firstName
 *         - lastName
 *         - mobileNumber
 *         - email
 *         - role
 *         - password
 *       properties:
 *         firstName:
 *           type: string
 *           trim: true
 *         lastName:
 *           type: string
 *           trim: true
 *         mobileNumber:
 *           type: string
 *           description: Must be a 10-digit number.
 *           example: "9876543210"
 *         email:
 *           type: string
 *           unique: true
 *           description: Must be a valid email format.
 *           example: "testuser@example.com"
 *         role:
 *           type: string
 *           enum: [User, Admin]
 *           example: "User"
 *         password:
 *           type: string
 *           description: Minimum 6 characters.
 *           example: "password123"
 *
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: "testuser@example.com"
 *         password:
 *           type: string
 *           example: "password123"
 */

/**
 * @swagger
 * tags:
 *   name: User
 *   description: User authentication and management
 */

/**
 * @swagger
 * /api/v1/user/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Success"
 *       500:
 *         description: Server error.
 */

/**
 * @swagger
 * /api/v1/user/login:
 *   post:
 *     summary: Log in a user
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful, returns user info and a JWT token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 userName:
 *                   type: string
 *                   example: "JohnD"
 *                 role:
 *                   type: string
 *                   example: "User"
 *                 token:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *                 id:
 *                   type: string
 *                   example: "60d0fe4f5311236168a109ca"
 *       404:
 *         description: User not found.
 *       500:
 *         description: Server error.
 */