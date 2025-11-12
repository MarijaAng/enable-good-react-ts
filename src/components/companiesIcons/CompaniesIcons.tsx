import { SiAdobe, SiShopify, SiAsana } from "react-icons/si";
import { FaMedium } from "react-icons/fa6";
import { FaSpotify, FaBitcoin } from "react-icons/fa";
import styles from "./CompaniesIcons.module.scss";

type CompaniesIconsProps = {
  color?: "black";
};

export const CompaniesIcons = ({ color }: CompaniesIconsProps) => {
  return (
    <div className={`${styles.icons} ${color ? styles[color] : styles.icons}`}>
      <p>
        <SiAdobe />
        Adobe
      </p>
      <p>
        <FaMedium />
        Medium
      </p>
      <p>
        <SiShopify />
        shopify
      </p>
      <p>
        <FaSpotify />
        Spotify
      </p>
      <p>
        <FaBitcoin />
      </p>
      <p>
        <SiAsana />
        Asana
      </p>
    </div>
  );
};
