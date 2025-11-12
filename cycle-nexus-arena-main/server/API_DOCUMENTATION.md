# Cycle Nexus Arena API Documentation

## Base URL

```
http://localhost:5001/api
```

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Health Check

- **GET** `/health`
- **Description**: Check API status and database connection
- **Access**: Public
- **Response**: Server status, database connection, timestamp

### Authentication

#### Register User

- **POST** `/auth/register`
- **Description**: Register a new user account
- **Access**: Public
- **Body**: `{ username, email, password, region }`
- **Response**: JWT token and user data

#### Login User

- **POST** `/auth/login`
- **Description**: Login with email and password
- **Access**: Public
- **Body**: `{ email, password }`
- **Response**: JWT token and user data

#### Get Current User

- **GET** `/auth/me`
- **Description**: Get current authenticated user's profile
- **Access**: Private (requires auth)
- **Response**: Complete user profile with badges

#### Logout User

- **POST** `/auth/logout`
- **Description**: Logout current user
- **Access**: Private (requires auth)
- **Response**: Success message

### Users

#### Get User Profile

- **GET** `/users/profile/:userId`
- **Description**: Get public user profile
- **Access**: Public
- **Response**: User profile and recent builds

#### Update Profile

- **PUT** `/users/profile`
- **Description**: Update current user's profile
- **Access**: Private (requires auth)
- **Body**: `{ bio?, avatar?, preferences? }`
- **Response**: Updated user profile

#### Get User Builds

- **GET** `/users/builds/:userId`
- **Description**: Get user's builds with pagination
- **Access**: Public
- **Query**: `page, limit, category, sort`
- **Response**: Paginated builds list

#### Get User Statistics

- **GET** `/users/stats/:userId`
- **Description**: Get user's public statistics
- **Access**: Public
- **Response**: User stats and build analytics

### Builds

#### Get All Builds

- **GET** `/builds`
- **Description**: Get all public builds with filtering
- **Access**: Public
- **Query**: `page, limit, category, sort, search`
- **Response**: Paginated builds with filters

#### Get Build Details

- **GET** `/builds/:id`
- **Description**: Get detailed build information
- **Access**: Public
- **Response**: Complete build details with comments

#### Create Build

- **POST** `/builds`
- **Description**: Create a new bike build
- **Access**: Private (requires auth)
- **Body**: Build data with components and specifications
- **Response**: Created build data

#### Update Build

- **PUT** `/builds/:id`
- **Description**: Update existing build
- **Access**: Private (requires auth, owner only)
- **Body**: Updated build data
- **Response**: Updated build data

#### Delete Build

- **DELETE** `/builds/:id`
- **Description**: Delete a build
- **Access**: Private (requires auth, owner only)
- **Response**: Success message

#### Like/Unlike Build

- **POST** `/builds/:id/like`
- **Description**: Toggle like status on a build
- **Access**: Private (requires auth)
- **Response**: Updated like status and count

#### Add Comment

- **POST** `/builds/:id/comments`
- **Description**: Add comment to a build
- **Access**: Private (requires auth)
- **Body**: `{ content }`
- **Response**: Created comment data

### Badges

#### Get All Badges

- **GET** `/badges`
- **Description**: Get all available badges
- **Access**: Public
- **Response**: List of all badges with requirements

#### Get User Badges

- **GET** `/badges/user/:userId`
- **Description**: Get badges earned by a user
- **Access**: Public
- **Response**: User's earned badges with progress

#### Check Badge Eligibility

- **POST** `/badges/check/:userId`
- **Description**: Check and award eligible badges
- **Access**: Private (requires auth)
- **Response**: Newly awarded badges

### Challenges

#### Get All Challenges

- **GET** `/challenges`
- **Description**: Get challenges with filtering
- **Access**: Public
- **Query**: `status, category, page, limit`
- **Response**: Paginated challenges list

#### Get Active Challenges

- **GET** `/challenges/active`
- **Description**: Get currently active challenges
- **Access**: Public
- **Response**: List of active challenges

#### Get Upcoming Challenges

- **GET** `/challenges/upcoming`
- **Description**: Get upcoming challenges
- **Access**: Public
- **Response**: List of upcoming challenges

#### Register for Challenge

- **POST** `/challenges/:id/register`
- **Description**: Register for a challenge
- **Access**: Private (requires auth)
- **Response**: Registration confirmation

#### Submit Build to Challenge

- **POST** `/challenges/:id/submit`
- **Description**: Submit a build to a challenge
- **Access**: Private (requires auth)
- **Body**: `{ buildId }`
- **Response**: Submission confirmation

### Leaderboard

#### Get Global Leaderboard

- **GET** `/leaderboard`
- **Description**: Get global user rankings
- **Access**: Public
- **Query**: `region, limit, timeframe`
- **Response**: Ranked user list with stats

#### Get Regional Leaderboard

- **GET** `/leaderboard/region/:region`
- **Description**: Get regional user rankings
- **Access**: Public
- **Query**: `limit, timeframe`
- **Response**: Regional ranked user list

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  },
  "timestamp": "2024-11-04T10:30:00.000Z"
}
```

## Success Responses

All successful responses follow this format:

```json
{
  "success": true,
  "message": "Optional success message",
  "data": {
    // Response data
  },
  "timestamp": "2024-11-04T10:30:00.000Z"
}
```

## Rate Limiting

- **Window**: 15 minutes
- **Limit**: 100 requests per IP
- **Headers**: Rate limit info included in response headers

## File Uploads

Build images can be uploaded to `/uploads` endpoint with multipart/form-data.

- **Max Size**: 5MB
- **Formats**: JPG, PNG, GIF
- **Access**: Private (requires auth)

## Database Collections

- **users**: User accounts and profiles
- **builds**: Bike build submissions
- **badges**: Achievement badges
- **challenges**: Competition challenges

## Environment Variables

```env
NODE_ENV=development
PORT=5001
MONGODB_URI=mongodb://localhost:27017/cycle-nexus-arena
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:8080
```
