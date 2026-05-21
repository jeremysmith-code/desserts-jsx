import { title } from "process";
import type { Route } from "./+types/home";
import { index } from "@react-router/dev/routes";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  let desserts = [
    {
      ImageSrc: "image-waffle-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Waffle",
      description: "Waffle with Berries",
      price: "$6.50",
    },

    {
      ImageSrc: "image-creme-brulee-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Creme Brulee",
      description: "Vanilla Bean Creme Brulee",
      price: "$7.00",
    },

    {
      ImageSrc: "image-macaron-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Macaron",
      description: "Macaron mix of five",
      price: "$8.00",
    },

    {
      ImageSrc: "image-tiramisu-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Tiramisu",
      description: "Classic Tiramisu",
      price: "$5.50",
    },

    {
      ImageSrc: "image-baklava-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: " Baklava",
      description: "Pistachio Baklava",
      price: "$4.00",
    },

    {
      ImageSrc: "image-meringue-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Pie",
      description: "Lemon Meringue",
      price: "$5.00",
    },

    {
      ImageSrc: "image-cake-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Cake",
      description: "Red velvet cake",
      price: "$4.50",
    },

    {
      ImageSrc: "image-brownie-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Brownie",
      description: "Salted Caramel brownie",
      price: "$5.50",
    },

    {
      ImageSrc: "image-panna-cotta-desktop.jpg",
      button: "icon-add-to-cart.svg",
      title: "Panna Cotta",
      description: "Vanilla Panna Cotta",
      price: "$6.50",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="font-bold text-4xl">Desserts</h1>
      <div className="grid grid-cols-3 gap-4">
        {desserts.map((dessert, index) => (
          <div key={index}>
            <div className="relative">
              <img
                src={dessert.ImageSrc}
                alt={dessert.title}
                className="rounded-lg  "
              />
              <button className="absolute left-1/2 -translate-x-1/2 -bottom-10   bg-white flex gap-3 border border-gray-500 px-7 py-5 rounded-4xl">
                <img src={dessert.button} />
                Add to Cart
              </button>
            </div>
            <h3 className="text-gray-500 mt-7">{dessert.title}</h3>
            <p className="font-bold">{dessert.description}</p>
            <span className="text-orange-700">{dessert.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
