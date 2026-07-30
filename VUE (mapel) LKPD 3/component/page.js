import { Component } from "./component.js";
import { Navbar } from "./navbar.js";
import { Footer } from "./footer.js";

export class Page extends Component {
    render() {
        const navbar = new Navbar({ namaSekolah: "SMK Yadika Soreang", activePage: this.props.activePage }).render();
        const footer = new Footer().render();
        return `${navbar}${this.renderContent()}${footer}`;
    }

    // Sama seperti render() pada Component: WAJIB di-override oleh halaman turunannya
    renderContent() {
        throw new Error("Method renderContent() harus diimplementasikan oleh halaman turunannya!");
    }
}