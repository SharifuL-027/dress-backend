import express from "express";
import Product from "../models/Product.js";

const router = express.Router();
const FRONTEND_URL = process.env.CLIENT_URL || process.env.FRONTEND_URL || "https://dresstownbd.com";

router.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const pageUrl = `${FRONTEND_URL}/product/${req.params.id}`;

    const title = product
      ? `${product.name} - ৳${product.discountPrice || product.regularPrice || product.price} | DressTown`
      : "DressTown | Premium Fashion & Lifestyle";

    const description = product?.description
      ? product.description.replace(/<[^>]*>?/gm, "").replace(/"/g, "&quot;").slice(0, 155)
      : "Shop premium fashion and lifestyle apparel at DressTown.";

    const image =
      product?.images?.[0]?.url ||
      "https://res.cloudinary.com/dsrs8hryx/image/upload/v1789818500/DressTown_Logo_Png_oilfhm.png";

    res.set("Content-Type", "text/html");
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />

  <!-- Open Graph / WhatsApp / Facebook -->
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="DressTown" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:secure_url" content="${image}" />
  <meta property="og:image:width" content="800" />
  <meta property="og:image:height" content="800" />
  <meta property="og:url" content="${pageUrl}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${image}" />
</head>
<body></body>
</html>`);
  } catch (error) {
    res.status(500).send("Error generating preview");
  }
});

export default router;