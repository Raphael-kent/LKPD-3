import { Page } from "../component/page.js";

export class AboutPage extends Page {
    renderContent() {
        return `
        <main>
            <h1>Tentang Sekolah</h1>
            <p>Informasi tentang SMK Yadika Soreang.</p>
        </main>
    `;
    }
}
