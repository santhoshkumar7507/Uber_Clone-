import onboarding1 from "@/assets/onboarding_bg.png";
import car1 from "@/assets/uber_premium_car.png";
import car2 from "@/assets/uber_xl_car.png";

export const images = {
  onboarding1,
  car1,
  car2,
};

export const icons = {
  // Add icons if needed
};

export const onboarding = [
  {
    id: 1,
    title: "Premium Rides, On Demand",
    description: "Experience the ultimate comfort with our fleet of high-end luxury vehicles.",
    image: images.onboarding1,
  },
  {
    id: 2,
    title: "Safe & Professional",
    description: "Our top-rated drivers ensure you reach your destination safely and on time.",
    image: images.car1,
  },
  {
    id: 3,
    title: "Global Reach",
    description: "Book a ride anywhere in the world with just a single tap.",
    image: images.car2,
  },
];
