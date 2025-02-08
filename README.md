# Naruto Gaming API

## Overview

Welcome to the **Naruto Gaming API**, an API for accessing Naruto Gaming-related data, including anime genres, trending anime, episode sources, and more.

## API Information

- **Version:** 1.0.0
- **Base URL:** `/api/v1`
- **Description:** Provides endpoints related to Naruto Gaming functionality

## Endpoints

### 1. **Welcome Endpoint**

- **URL:** `/narutogaming`
- **Method:** `GET`
- **Description:** Returns a welcome message.
- **Response:**
  ```json
  {
    "success": true,
    "message": "Welcome to Naruto Gaming API"
  }
  ```

### 2. **Home Page Data**

- **URL:** `/narutogaming/home`
- **Method:** `GET`
- **Description:** Retrieves home page data including top anime lists, trending, and more.
- **Response:** JSON with categorized anime lists.

### 3. **Episode Sources**

- **URL:** `/narutogaming/episode/sources`
- **Method:** `GET`
- **Query Parameters:**
  - `animeEpisodeId` (required, `string`)
  - `server` (optional, `string`: `hd-1`, `hd-2`, `megacloud`, `streamsb`, `streamtape`)
  - `category` (optional, `string`: `sub`, `dub`, `raw`)
- **Response:** JSON with episode sources including subtitles, video qualities, and direct URLs.

## Installation & Usage

### **1. Clone the Repository**

```sh
git clone https://github.com/your-username/naruto-gaming-api.git
cd naruto-gaming-api
```

### **2. Install Dependencies**

```sh
npm install
```

### **3. Run the Server**

```sh
npm start
```

## Contributing

1. Fork the repository.
2. Create a new branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Create a pull request.

## License

This project is licensed under the MIT License.
