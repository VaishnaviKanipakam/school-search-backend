const express = require("express");
const app = express();
const mysql = require("mysql2");
const cors = require("cors");

app.use(express.json());
app.use(cors());

let db = null;
const initializeDbAndServer = async () => {
  try {
    db = mysql.createConnection({
      host: "localhost",
      user: "vaishu",
      password: "Bharu@96",
      database: "school_search_backend",
      insecureAuth: true,
    });
    app.listen(3004, () => {
      console.log("app listening at 3004...");
    });
    db.connect(function (err) {
      if (err) throw err;
      console.log("Conected!");
    });
  } catch (e) {
    console.log(`DB Error: ${e.message}`);
    process.exit(1);
  }
};

initializeDbAndServer();

// Add School aPI
app.post("/add_school", (request, response) => {
  const schoolDetails = request.body;
  const {
    schoolName,
    schoolAddress,
    city,
    state,
    contactNumber,
    schoolImage,
    schoolEmailId,
  } = schoolDetails;

  const create_school_information_table = `
        CREATE TABLE IF NOT EXISTS  school_details (
            school_id INTEGER NOT NULL AUTO_INCREMENT,
            school_name VARCHAR (1000),
            school_address VARCHAR (1000),
            school_city VARCHAR (1000),
            school_state VARCHAR (1000),
            school_contact_number VARCHAR (10),
            school_image VARCHAR (1000),
            emial_id VARCHAR (1000),
             PRIMARY KEY (school_id)
            );`;

  db.query(create_school_information_table, (err, result) => {
    if (err) {
      response.status(500)
      return;
    }

    const insert_school_details = `
    INSERT INTO
        school_details (school_name, school_address, school_city, school_state, school_contact_number, school_image,  emial_id)
    VALUES (
        "${schoolName}", "${schoolAddress}", "${city}", "${state}", ${contactNumber}, "${schoolImage}", "${schoolEmailId}"
    );`;

    db.query(insert_school_details, (err, result) => {
      if (err) {
        response.status(500).json("Cannot Add School Information");
        return;
      }
      response.status(200).json("School Details Added Successfully");
    });
  });
});

// Show Shools API
app.get("/show_schools", (request, respose) => {
    const get_list_of_schools_query = `
        SELECT
         *
        FROM 
         school_details;
    `;
    db.query(get_list_of_schools_query, (err, result) => {
        if(err){
            respose.status(500).json("Cannot Get Schools List")
            return
        }
        respose.status(200).json(result)
    })
})
