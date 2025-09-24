// Logo và thông tin của các hãng xe
export const carBrandLogos = {
  // Hãng xe phổ biến
  "Toyota": {
    logo: "/car-logos/Toyota Logo.png",
    svg: null,
    fallback: "T",
    color: "#EB0A1E"
  },
  "Honda": {
    logo: "/car-logos/Honda.png",
    svg: null,
    fallback: "H",
    color: "#C8102E"
  },
  "BMW": {
    logo: "/car-logos/bmw.png",
    svg: null,
    fallback: "B",
    color: "#0066CC"
  },
  "Mercedes": {
    logo: "/car-logos/Mercedes-Benz Logo.jpg",
    svg: null,
    fallback: "M",
    color: "#00ADEF"
  },
  "Audi": {
    logo: "/car-logos/audi.png",
    svg: null,
    fallback: "A",
    color: "#BB0A30"
  },
  "Hyundai": {
    logo: "/car-logos/Hyundai Logo.png",
    svg: null,
    fallback: "H",
    color: "#002C5F"
  },
  "Kia": {
    logo: "/car-logos/Kia.jpg",
    svg: null,
    fallback: "K",
    color: "#05141F"
  },
  "Mazda": {
    logo: "/car-logos/Mazda Logo.png",
    svg: null,
    fallback: "M",
    color: "#101820"
  },
  "Nissan": {
    logo: "/car-logos/nissan-logo.png",
    svg: null,
    fallback: "N",
    color: "#C3002F"
  },
  "Suzuki": {
    logo: "/car-logos/Suzuki-logo.jpg",
    svg: null,
    fallback: "S",
    color: "#E30613"
  },
  "Ford": {
    logo: "/car-logos/Ford.png",
    svg: null,
    fallback: "F",
    color: "#003478"
  },
  "Chevrolet": {
    logo: "/car-logos/Chevrolet Logo.jpg",
    svg: null,
    fallback: "C",
    color: "#FFC72C"
  },
  "Mitsubishi": {
    logo: "/car-logos/mitsubishi.png",
    svg: null,
    fallback: "M",
    color: "#E60012"
  },
  "Lexus": {
    logo: "/car-logos/Lexus Logo.jpg",
    svg: null,
    fallback: "L",
    color: "#000000"
  },
  "Infiniti": {
    logo: "/car-logos/infiniti.png",
    svg: null,
    fallback: "I",
    color: "#000000"
  },
  "Acura": {
    logo: "/car-logos/acura.png",
    svg: null,
    fallback: "A",
    color: "#000000"
  },
  "Volvo": {
    logo: "/car-logos/volvo.png",
    svg: null,
    fallback: "V",
    color: "#003057"
  },
  "Porsche": {
    logo: "/car-logos/Porsche Logo.png",
    svg: null,
    fallback: "P",
    color: "#000000"
  },
  "Ferrari": {
    logo: "/car-logos/ferrari.png",
    svg: null,
    fallback: "F",
    color: "#DC143C"
  },
  "Lamborghini": {
    logo: "/car-logos/lamborghini.png",
    svg: null,
    fallback: "L",
    color: "#FFD700"
  },
  "McLaren": {
    logo: "/car-logos/mclaren.png",
    svg: null,
    fallback: "M",
    color: "#FF0000"
  },
  "Bentley": {
    logo: "/car-logos/bentley-logo.png",
    svg: null,
    fallback: "B",
    color: "#000000"
  },
  "Rolls-Royce": {
    logo: "/car-logos/rolls-royce.png",
    svg: null,
    fallback: "R",
    color: "#000000"
  },
  "Aston Martin": {
    logo: "/car-logos/aston-martin.png",
    svg: null,
    fallback: "A",
    color: "#000000"
  },
  "Jaguar": {
    logo: "/car-logos/jaguar.png",
    svg: null,
    fallback: "J",
    color: "#000000"
  },
  "Maserati": {
    logo: "/car-logos/maserati.png",
    svg: null,
    fallback: "M",
    color: "#000000"
  },
  "Genesis": {
    logo: "/car-logos/genesis.png",
    svg: null,
    fallback: "G",
    color: "#000000"
  },
  "Bugatti": {
    logo: "/car-logos/bugatti.png",
    svg: null,
    fallback: "B",
    color: "#000000"
  },
  "Koenigsegg": {
    logo: "/car-logos/koenigsegg.png",
    svg: null,
    fallback: "K",
    color: "#000000"
  },
  "Pagani": {
    logo: "/car-logos/pagani.png",
    svg: null,
    fallback: "P",
    color: "#000000"
  },
  "Tesla": {
    logo: "/car-logos/Tesla Logo.png",
    svg: null,
    fallback: "T",
    color: "#CC0000"
  }
};

// Hàm lấy thông tin logo của hãng xe
export const getCarBrandLogo = (brandName) => {
  return carBrandLogos[brandName] || {
    logo: null,
    fallback: brandName.charAt(0),
    color: "#3b82f6"
  };
};
