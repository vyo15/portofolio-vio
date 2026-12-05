import imsImg from "../assets/IMS.webp";
import ecommerceImg from "../assets/E-Commerce.webp";
import deteksiImg from "../assets/Proses deteksi.webp";

export const projects = [
  {
    id: "ims",
    title: "Inventory Management System",
    category: "Web & Desktop Application",
    desc: "Aplikasi untuk mengelola inventaris, stok, produk, pesanan, dan keuangan.",
    image: imsImg,
    imageAlt: "Tampilan aplikasi Inventory Management System",
    imageWidth: 1250,
    imageHeight: 729,
    link: "https://vyo15.github.io/Inventory-App",
    linkLabel: "Lihat aplikasi",
  },
  {
    id: "ecommerce",
    title: "Website E-Commerce",
    category: "Dalam pengembangan",
    desc: "Website toko online dengan katalog produk, keranjang belanja, autentikasi Google, dan panel admin.",
    image: ecommerceImg,
    imageAlt: "Tampilan halaman profil admin Website E-Commerce",
    imageWidth: 1250,
    imageHeight: 978,
    link: "https://ziyo-craft.vercel.app/",
    linkLabel: "Lihat website",
  },
  {
    id: "object-detection",
    title: "Object Detection System",
    category: "Computer Vision",
    desc: "Sistem deteksi objek secara real-time untuk mengenali objek melalui kamera.",
    image: deteksiImg,
    imageAlt: "Dokumentasi empat foto pengujian sistem deteksi objek",
    imageWidth: 1250,
    imageHeight: 978,
    link: "https://drive.google.com/file/d/11k8_4vKWj0fnG107EW2NeVfgmmI71c1P/view",
    linkLabel: "Lihat dokumentasi",
  },
];
