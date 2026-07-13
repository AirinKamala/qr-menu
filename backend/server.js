const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const cors = require("cors");
const fs = require("fs");
const fileUpload = require("express-fileupload");

const app = express();
app.use(cors());
app.use(fileUpload());
app.use(express.json());

//========= Setup DB =========
const db = mysql
  .createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "qr-menu",
  })
;
const baseUrl = "http://localhost:3000";

//========= Connection =========
db.connect((err) => {
  if (err) console.error("Cannot connect DB" + err.stack);
  else console.log("Success connect DB!");
});

//========= IMG upload =========
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//========= Route Menu =========
app.get("/api/menu", (req, res) => {
  const sql = "SELECT * FROM menu_items ORDER BY id desc";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.get("/api/menu/user", (req, res)=>{
  const sql = "SELECT * FROM menu_items WHERE is_available='1' ORDER BY id DESC"
  db.query(sql, (err, result)=>{
    if(err) return res.status(500).json({message: 'Cant get data!', error: err.message})
      return res.json(result)
  })
})

app.get("/api/menu/:id", (req, res) => {
  const toId = parseInt(req.params.id, 10);
  const sql = `SELECT * FROM menu_items WHERE id = ?`;
  db.query(sql, [toId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Menu item not found" });
    res.json(result[0]);
  });
});

app.post("/api/menu", (req, res) => {
  const { category_id, name, description, price, is_available } = req.body;
  console.log(req);
  if (!req.files || !req.files.image) {
    return res.status(400).json({ message: "No Image Uploaded." });
  }

  const uploadImage = req.files.image;
  const uniqueName = Date.now() + "-" + uploadImage.name.replace(/\s+/g, "-");
  const uploadPath = path.join(__dirname, "uploads", uniqueName);

  uploadImage.mv(uploadPath, (err) => {
    if (err)
      return res
        .status(500)
        .json({ message: "Failled to save image locally", error: err });

    const sql = `INSERT INTO menu_items ( category_id, name, description, price, is_available, img_link) VALUES (?,?,?,?,?,?)`;
    db.query(
      sql,
      [category_id, name, description, price, is_available, uniqueName],
      (error, result) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(201).json({
          message: "Success ad product",
          data: { id: result.insertId },
        });
      },
    );
  });
});

app.put("/api/menu/:id", (req, res) => {

  const toId = req.params.id;
  const { category_id, name, description, price, is_available } = req.body;

  //if user dont change item photo
  if (!req.files || !req.files.image) {
    const sql = `UPDATE menu_items SET  category_id = ?, name= ?, description= ?, price=?, is_available = ? WHERE id = ?`;
    db.query(
      sql, [category_id, name, description, price, is_available, toId],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
          message: "Success edit data",
          data: result,
        });
      },
    );
    return
  }

  //if user dont change item photo
    //delete old image
  const imgSql = `SELECT img_link FROM menu_items WHERE id = ?`;
  db.query(imgSql, [req.params.id], (errImage, resultImg) => {
    if (errImage) return res.status(500).json({ message: errImage.message });
    if (resultImg.length === 0)
      return res.status(404).json({ message: "Not found" });
    const imgLink = resultImg[0].img_link;

    const filePath = path.join(__dirname, "uploads", imgLink);
    if (imgLink && fs.existsSync(filePath)) {
      fs.unlink(filePath, (errRm) => {
        if (errRm) return res.status(500).json({ message: errRm.message });
        else console.log("success unlink photos");
      });
    }
  });
    //rename new image
  const uploadImage = req.files.image;
  const uniqueName = Date.now() + "-" + uploadImage.name.replace(/\s+/g, "-");
  const uploadPath = path.join(__dirname, "uploads", uniqueName);
  
  // move image to local
  uploadImage.mv(uploadPath, (err) => {
    if (err)
      return res.status(500).json({ message: "Failled to save image locally", error: err.message });
  
    //send to database
    const sql = `UPDATE menu_items SET  category_id = ?, name= ?, description= ?, price=?, is_available = ?, img_link = ? WHERE id = ?`;
    db.query(
      sql, [category_id, name, description, price, is_available, uniqueName, toId],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
          message: "Success edit data",
          data: result,
        });
      },
    );
  });
});


app.delete("/api/menu/:id", (req, res) => {
  const toId = req.params.id;
  const imgSql = `SELECT img_link FROM menu_items WHERE id= ?`;
  db.query(imgSql, [toId], (err, hasil) => {
    if (err) return res.status(500).json({ message: err.message });
    if (hasil.length === 0)
      return res.status(404).json({ error: "Item not found!" });

    const image_link = hasil[0].img_link;
    const filePath = path.join(__dirname, "uploads", image_link);
    console.log(`Checking if file exists: ${filePath}`);
    if (image_link && fs.existsSync(filePath)) {
      fs.unlink(filePath, (errImage) => {
        if (errImage) res.status(500).json({ message: "err" + errImage });
        else console.log("Succcess unlink image");
      });
    }
  });

  const sql = `DELETE FROM menu_items WHERE id = ?`;
  console.log(req);
  db.query(sql, [toId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.status(200).json({
      message: "Success delete data",
      data: result,
    });
  });
});

//========= Route Order =========
app.post("/api/order", (req, res) => {
  console.log(req.body);
  const { name, location, total_price, items } = req.body;
  const orderQuery = `INSERT INTO orders (name, location, total_price) VALUES (?,?,?)`;
  db.query(orderQuery, [name, location, total_price], (err, result) => {
    if (err) res.status(500).json({ message: err.message });

    const orderId = result.insertId;
    const orderItems = items.map((item) => [
      orderId,
      item.id,
      item.qty,
      item.price_at_purchase,
    ]);

    const itemsSql = `INSERT INTO orders_items (order_id, menu_item_id, qty, price_at_purchase) VALUES ?`;
    db.query(itemsSql, [orderItems], (errItem) => {
      if (errItem) return res.status(500).json({ message: errItem.message });

      res.status(201).json({
        message: "Order Accepted!",
        order_id: orderId,
      });
    });
  });
});

app.get("/api/order", (req, res) => {
  const sql = `SELECT * FROM orders`;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(200).json(result);
  });
});

app.get("/api/order/:id", (res, req) => {
  const toId = req.params.id;
  const sql = `SELECT * FROM orders_items WHERE order_id = ?`;
  db.query(sql, [toId], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(500).json(result);
  });
});

app.get("/api/categories", (req, res) => {
  const sql = `SELECT * FROM categories`;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(200).json(result);
  });
});
//========= Port Listen =========
app.listen(3000, () => {
  console.log("Backend run on http://localhost:3000");
});
