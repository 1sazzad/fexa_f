import { Link } from "react-router-dom";
import { publicAsset } from "../../config/assets";
import { ROUTES } from "../../config/routes";

export default function BrandLogo({ onNavigate }) {
  return (
    <Link to={ROUTES.home} onClick={onNavigate} className="fx-nav-brand" aria-label="Fexa Agent home">
      <img src={publicAsset("images/logo.png")} alt="" width="120" height="32" />
      <span>Fexa Agent</span>
    </Link>
  );
}
