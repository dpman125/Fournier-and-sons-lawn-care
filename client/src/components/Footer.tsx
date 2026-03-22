export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>
                    &copy; {year} Fournier &amp; Sons Lawn Care Service. All rights
                    reserved.
                </p>
                <p className="footer-location">Joppa, MD — Locally Owned &amp; Operated</p>
            </div>
        </footer>
    );
}
