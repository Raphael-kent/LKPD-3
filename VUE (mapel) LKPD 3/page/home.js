import { Page } from "../component/page.js";

export class HomePage extends Page {
    renderContent() {
        return `
        <main>
            <h1>Welcome to SMK Yadika Soreang - Home</h1>
            <p>ini adalah halaman utama dari website SMK Yadika Soreang</p>
        </main>
    `;
    }
}