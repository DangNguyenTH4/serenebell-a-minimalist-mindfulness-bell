# SereneBell: A Minimalist Mindfulness Bell

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DangNguyenTH4/serenebell-a-minimalist-mindfulness-bell)

SereneBell is a beautifully crafted, minimalist web application designed to aid meditation and mindfulness practices. It provides a clean, tranquil, and distraction-free interface for playing a mindfulness bell at user-defined intervals. The core of the application is a highly intuitive timer control panel where users can set a duration, choose from a selection of calming bell sounds, and start their session. The visual design emphasizes peace and focus, utilizing a soft color palette, generous white space, and subtle, fluid animations. The application is a single-page experience, ensuring the user can begin their mindfulness practice with zero friction.

## ✨ Key Features

- **Minimalist & Distraction-Free UI**: A clean, centered interface designed for focus and tranquility.
- **Customizable Sessions**: Easily adjust the session duration with an intuitive slider.
- **Variety of Sounds**: Choose from a curated list of high-quality, calming bell sounds.
- **Full Timer Control**: Simple controls to start, pause, and reset your mindfulness session.
- **Visual Progress Indicator**: An elegant circular progress bar visualizes the time remaining.
- **Instant Access**: A single-page application for a seamless, zero-friction experience.

## 🚀 Technology Stack

- **Frontend**: [React](https://react.dev/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Cloudflare Pages & Workers](https://workers.cloudflare.com/)

## 🏁 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Bun](https://bun.sh/) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/serene-bell.git
    cd serene-bell
    ```

2.  **Install dependencies:**
    This project uses Bun as the package manager.
    ```bash
    bun install
    ```

### Running the Development Server

To start the local development server, run the following command:

```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

## 🛠️ Development

This project is built with a modern, component-based architecture.

### Scripts

- `bun run dev`: Starts the Vite development server with hot-reloading.
- `bun run build`: Builds the application for production.
- `bun run lint`: Lints the codebase using ESLint.
- `bun run deploy`: Builds the project and deploys it to Cloudflare Pages.

### Project Structure

- `src/`: Contains all the frontend source code, including React components, pages, hooks, and styles.
- `src/pages/HomePage.tsx`: The main entry point and single view for the application.
- `src/stores/bell-store.ts`: The Zustand store for managing application state.
- `worker/`: Contains the Cloudflare Worker code for server-side logic (if any).

## 🚀 Deployment

This application is designed for easy deployment on the Cloudflare network.

### Deploy with a Single Click

You can deploy your own version of SereneBell to Cloudflare with a single click.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DangNguyenTH4/serenebell-a-minimalist-mindfulness-bell)

### Manual Deployment

1.  **Login to Wrangler:**
    Authenticate with your Cloudflare account.
    ```bash
    bunx wrangler login
    ```

2.  **Run the deploy script:**
    This command will build the application and deploy it using the Wrangler CLI.
    ```bash
    bun run deploy
    ```

Wrangler will handle the process of uploading your static assets to Cloudflare Pages and deploying any associated Worker functions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any bugs or feature requests.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.