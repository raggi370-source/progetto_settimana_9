import "../css/heder.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Heder = () => {
    return (
        <div className="spazio_header">
            <div className="sinistra_header">
                <h2>TV Shows</h2>
                <select className="genres-select">
                    <option value="" hidden>Genres</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option>
                    <option value="thriller">Thriller</option>
                    <option value="action">Action</option>
                    <option value="horror">Horror</option>
                </select>
            </div>

            <div className="heder-icons">
                <i className="bi bi-grid-fill"></i>
                <i className="bi bi-grid-3x3-gap-fill"></i>
            </div>
        </div>
    );
};

export default Heder;
