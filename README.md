# Ankit Kumar - 3D Cinematic Portfolio

This is a premium, 3D cinematic portfolio built with modern web technologies to showcase skills in Full Stack Development and AI.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4, Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Icons:** Lucide React

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment on Render

This project is configured for easy deployment on Render using the included `render.yaml` file.

1. Connect your GitHub repository to Render.
2. Select "Blueprint" deployment and point it to the `render.yaml` file.
3. Render will automatically configure the build and start commands (`npm run build` and `npm run start`).
4. Ensure your Node.js version on Render is compatible with Next.js 15 (Node 18+ recommended).

## Customization

- **3D Avatar/Hero Photo:** Replace the placeholder in `src/components/sections/Hero.tsx` with your uploaded mountain photo by importing it as a texture.
- **Colors:** Adjust the neon colors in `src/app/globals.css`.
