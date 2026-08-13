const express=require("express"),cors=require("cors"),{Pool}=require("pg");
const app=express();app.use(cors());app.use(express.json());
const pool=new Pool({host:process.env.DB_HOST||"database",port:process.env.DB_PORT||5432,database:process.env.DB_NAME||"vehicle_tracker",user:process.env.DB_USER||"admin",password:process.env.DB_PASSWORD||"password"});
async function init(){await pool.query(`CREATE TABLE IF NOT EXISTS vehicles(id SERIAL PRIMARY KEY,number TEXT NOT NULL,owner TEXT NOT NULL,model TEXT NOT NULL,year TEXT NOT NULL);CREATE TABLE IF NOT EXISTS services(id SERIAL PRIMARY KEY,vehicle_id INT REFERENCES vehicles(id) ON DELETE CASCADE,date DATE NOT NULL,description TEXT NOT NULL,cost NUMERIC NOT NULL)`)}
app.get("/api/vehicles",async(req,res)=>{const v=await pool.query("SELECT * FROM vehicles ORDER BY id DESC");for(const x of v.rows){x.services=(await pool.query("SELECT * FROM services WHERE vehicle_id=$1 ORDER BY date DESC",[x.id])).rows}res.json(v.rows)});
app.post("/api/vehicles",async(req,res)=>{const {number,owner,model,year}=req.body;await pool.query("INSERT INTO vehicles(number,owner,model,year) VALUES($1,$2,$3,$4)",[number,owner,model,year]);res.json({ok:true})});
app.put("/api/vehicles/:id",async(req,res)=>{const {number,owner,model,year}=req.body;await pool.query("UPDATE vehicles SET number=$1,owner=$2,model=$3,year=$4 WHERE id=$5",[number,owner,model,year,req.params.id]);res.json({ok:true})});
app.delete("/api/vehicles/:id",async(req,res)=>{await pool.query("DELETE FROM vehicles WHERE id=$1",[req.params.id]);res.json({ok:true})});
app.post("/api/vehicles/:id/services",async(req,res)=>{const {date,description,cost}=req.body;await pool.query("INSERT INTO services(vehicle_id,date,description,cost) VALUES($1,$2,$3,$4)",[req.params.id,date,description,cost]);res.json({ok:true})});
app.get("/api/health",(req,res)=>res.json({status:"ok"}));
init().then(()=>app.listen(5000,()=>console.log("API on 5000"))).catch(console.error);