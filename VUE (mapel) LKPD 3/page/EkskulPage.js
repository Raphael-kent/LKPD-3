import { Page } from "../component/page.js";

export class EkskulPage extends Page {
    renderContent() {
        return `
        <main>
            <h1>Ekstrakurikuler</h1>
            <p>Berikut beberapa kegiatan ekstrakurikuler di SMK Yadika Soreang:</p>
            <ul>
                <li>Basket</li>
                <li>Programming</li>
                <li>Jurnalistik</li>
                <li>Tari</li>
            </ul>
        </main>
        `;
    }
}
