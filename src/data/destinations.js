// src/data/destinations.js

// Import all images
import goa from '../assets/images/goa.jpeg';
import phuket from '../assets/images/phuket.jpeg';
import bali from '../assets/images/bali.jpeg';
import boracay from '../assets/images/boracay.jpeg';
import miyako from '../assets/images/miyako.jpeg';
import himalayas from '../assets/images/himalayas.jpeg';
import fuji from '../assets/images/fuji.jpeg';
import kinabalu from '../assets/images/kinabalu.jpeg';
import tienShan from '../assets/images/tienShan.jpeg';
import karakoram from '../assets/images/karakoram.jpeg';
import tokyo from '../assets/images/tokyo.jpeg';
import bangkok from '../assets/images/bangkok.jpeg';
import singapore from '../assets/images/singapore.jpeg';
import dubai from '../assets/images/dubai.jpeg';
import kyoto from '../assets/images/kyoto.jpeg';
import nice from '../assets/images/nice.jpeg';
import amalfi from '../assets/images/amalfi.jpeg';
import ibiza from '../assets/images/ibiza.jpeg';
import santorini from '../assets/images/santorini.jpeg';
import algarve from '../assets/images/algarve.jpeg';
import swissAlps from '../assets/images/swissAlps.jpeg';
import dolomites from '../assets/images/dolomites.jpeg';
import pyrenees from '../assets/images/pyrenees.jpeg';
import carpathians from '../assets/images/carpathians.jpeg';
import benNevis from '../assets/images/benNevis.jpeg';
import paris from '../assets/images/paris.jpeg';
import london from '../assets/images/london.jpeg';
import barcelona from '../assets/images/barcelona.jpeg';
import rome from '../assets/images/rome.jpeg';
import vienna from '../assets/images/vienna.jpeg';
import zanzibar from '../assets/images/zanzibar.jpeg';
import diani from '../assets/images/diani.jpeg';
import bazaruto from '../assets/images/bazaruto.jpeg';
import capetown from '../assets/images/capetown.jpeg';
import seychelles from '../assets/images/seychelles.jpeg';
import kilimanjaro from '../assets/images/kilimanjaro.jpeg';
import atlas from '../assets/images/atlas.jpeg';
import drakensberg from '../assets/images/drakensberg.jpeg';
import simien from '../assets/images/simien.jpeg';
import rwenzori from '../assets/images/rwenzori.jpeg';
import cairo from '../assets/images/cairo.jpeg';
import marrakech from '../assets/images/marrakech.jpeg';
import nairobi from '../assets/images/nairobi.jpeg';
import addisAbaba from '../assets/images/addisAbaba.jpeg';

const destinations = [
  // 🌴 Asia - Beaches
  { name: "Goa, India", region: "Asia", type: "Beach", description: "Golden beaches, vibrant nightlife, and Portuguese heritage.", image: goa },
  { name: "Phuket, Thailand", region: "Asia", type: "Beach", description: "Tropical paradise famous for clear waters and lively resorts.", image: phuket },
  { name: "Bali, Indonesia", region: "Asia", type: "Beach", description: "Stunning beaches, surf spots, and cultural richness.", image: bali },
  { name: "Boracay, Philippines", region: "Asia", type: "Beach", description: "Powdery white sands and a perfect tropical getaway.", image: boracay },
  { name: "Miyako Island, Japan", region: "Asia", type: "Beach", description: "Crystal-clear waters and beautiful coral reefs.", image: miyako },

  // 🏔 Asia - Mountains
  { name: "Himalayas, Nepal", region: "Asia", type: "Mountain", description: "Home to Everest, offering breathtaking treks and snow peaks.", image: himalayas },
  { name: "Mount Fuji, Japan", region: "Asia", type: "Mountain", description: "Japan’s iconic snow-capped peak, perfect for hiking and views.", image: fuji },
  { name: "Mount Kinabalu, Malaysia", region: "Asia", type: "Mountain", description: "A UNESCO site with rich biodiversity and majestic summit views.", image: kinabalu },
  { name: "Tien Shan Mountains, Kazakhstan", region: "Asia", type: "Mountain", description: "The 'Celestial Mountains' with glaciers and alpine scenery.", image: tienShan },
  { name: "Karakoram Range, Pakistan", region: "Asia", type: "Mountain", description: "Spectacular high peaks including K2, a mountaineer’s dream.", image: karakoram },

  // 🏙 Asia - Cities
  { name: "Tokyo, Japan", region: "Asia", type: "City", description: "Bustling metropolis blending tradition and futuristic tech.", image: tokyo },
  { name: "Bangkok, Thailand", region: "Asia", type: "City", description: "Vibrant street life, ornate temples, and floating markets.", image: bangkok },
  { name: "Singapore", region: "Asia", type: "City", description: "Modern city with iconic skyline, Marina Bay, and green spaces.", image: singapore },
  { name: "Dubai, UAE", region: "Asia", type: "City", description: "Luxury shopping, ultramodern architecture, and desert adventures.", image: dubai },
  { name: "Kyoto, Japan", region: "Asia", type: "City", description: "Peaceful temples, traditional tea houses, and hidden gardens.", image: kyoto },

  // 🌴 Europe - Beaches
  { name: "Nice, France", region: "Europe", type: "Beach", description: "French Riviera hotspot with pebble beaches and blue waters.", image: nice },
  { name: "Amalfi Coast, Italy", region: "Europe", type: "Beach", description: "Stunning coastal cliffs with colorful villages and beaches.", image: amalfi },
  { name: "Ibiza, Spain", region: "Europe", type: "Beach", description: "Famous for nightlife, turquoise waters, and hidden coves.", image: ibiza },
  { name: "Santorini, Greece", region: "Europe", type: "Beach", description: "Volcanic beaches and iconic whitewashed houses with blue domes.", image: santorini },
  { name: "Algarve, Portugal", region: "Europe", type: "Beach", description: "Golden cliffs, hidden caves, and some of Europe’s best beaches.", image: algarve },

  // 🏔 Europe - Mountains
  { name: "Swiss Alps, Switzerland", region: "Europe", type: "Mountain", description: "Snow-capped peaks, ski resorts, and breathtaking alpine views.", image: swissAlps },
  { name: "Dolomites, Italy", region: "Europe", type: "Mountain", description: "Jagged limestone peaks, scenic valleys, and hiking trails.", image: dolomites },
  { name: "Pyrenees, France-Spain", region: "Europe", type: "Mountain", description: "Natural border between France and Spain with stunning trails.", image: pyrenees },
  { name: "Carpathian Mountains, Romania", region: "Europe", type: "Mountain", description: "Forested peaks, castles, and legends of Dracula.", image: carpathians },
  { name: "Ben Nevis, Scotland", region: "Europe", type: "Mountain", description: "UK’s highest peak, popular with hikers and climbers.", image: benNevis },

  // 🏙 Europe - Cities
  { name: "Paris, France", region: "Europe", type: "City", description: "City of Light with Eiffel Tower, museums, and romance.", image: paris },
  { name: "London, UK", region: "Europe", type: "City", description: "Historic landmarks, royal palaces, and modern skyline.", image: london },
  { name: "Barcelona, Spain", region: "Europe", type: "City", description: "Gaudí architecture, beaches, and vibrant street culture.", image: barcelona },
  { name: "Rome, Italy", region: "Europe", type: "City", description: "The Eternal City with ancient ruins and Renaissance art.", image: rome },
  { name: "Vienna, Austria", region: "Europe", type: "City", description: "Elegant architecture, classical music, and rich history.", image: vienna },

  // 🌴 Africa - Beaches
  { name: "Zanzibar, Tanzania", region: "Africa", type: "Beach", description: "White sands, spice markets, and turquoise Indian Ocean waters.", image: zanzibar },
  { name: "Diani Beach, Kenya", region: "Africa", type: "Beach", description: "Palm-fringed beaches, coral reefs, and clear waters.", image: diani },
  { name: "Bazaruto Archipelago, Mozambique", region: "Africa", type: "Beach", description: "Remote islands with pristine beaches and marine life.", image: bazaruto },
  { name: "Cape Town, South Africa", region: "Africa", type: "Beach", description: "Golden sands framed by Table Mountain and vibrant culture.", image: capetown },
  { name: "Seychelles", region: "Africa", type: "Beach", description: "Exotic archipelago with picture-perfect beaches and lagoons.", image: seychelles },

  // 🏔 Africa - Mountains
  { name: "Mount Kilimanjaro, Tanzania", region: "Africa", type: "Mountain", description: "Africa’s tallest peak with iconic snow-capped summit.", image: kilimanjaro },
  { name: "Atlas Mountains, Morocco", region: "Africa", type: "Mountain", description: "Rugged mountain range with Berber villages and valleys.", image: atlas },
  { name: "Drakensberg, South Africa", region: "Africa", type: "Mountain", description: "Dramatic cliffs, waterfalls, and hiking trails.", image: drakensberg },
  { name: "Simien Mountains, Ethiopia", region: "Africa", type: "Mountain", description: "UNESCO-listed park with unique wildlife and deep gorges.", image: simien },
  { name: "Rwenzori Mountains, Uganda", region: "Africa", type: "Mountain", description: "The 'Mountains of the Moon' with glaciers and rare flora.", image: rwenzori },

  // 🏙 Africa - Cities
  { name: "Cairo, Egypt", region: "Africa", type: "City", description: "Historic capital with pyramids, Nile River, and museums.", image: cairo },
  { name: "Cape Town, South Africa", region: "Africa", type: "City", description: "Coastal city with Table Mountain and vibrant culture.", image: capetown },
  { name: "Marrakech, Morocco", region: "Africa", type: "City", description: "Bustling medinas, palaces, and colorful souks.", image: marrakech },
  { name: "Nairobi, Kenya", region: "Africa", type: "City", description: "East Africa’s hub blending city life with nearby safaris.", image: nairobi },
  { name: "Addis Ababa, Ethiopia", region: "Africa", type: "City", description: "Highland capital with rich culture and historic sites.", image: addisAbaba },
];
export default destinations;
