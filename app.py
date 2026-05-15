from flask import Flask, request, jsonify, send_file
from flask_mysqldb import MySQL
from flask_cors import CORS
import pandas as pd

app = Flask(__name__)

CORS(app)

# koneksi database
app.config["MYSQL_HOST"] = "127.0.0.1"
app.config["MYSQL_PORT"] = 3306
app.config["MYSQL_USER"] = "root"
app.config["MYSQL_PASSWORD"] = ""
app.config["MYSQL_DB"] = "berkah_wangi_store"

mysql = MySQL(app)


@app.route("/")
def home():
    return "Flask jalan cuy"


@app.route("/checkout", methods=["POST"])
def checkout():

    data = request.json

    nama = data["nama"]
    kontak = data["kontak"]
    alamat = data["alamat"]
    catatan = data["catatan"]
    produk = data["produk"]
    
    produk_text = ""

    for item in produk:
        produk_text += (
            f"{item['nama']} "
            f"({item['isi']}) x{item['jumlah']} - "
            f"Rp {item['harga']}\n"
        )
    total_harga = data["total_harga"]

    cursor = mysql.connection.cursor()

    query = """
    INSERT INTO pesanan
    (
        nama,
        kontak,
        alamat,
        catatan,
        produk,
        total_harga
    )
    VALUES (%s,%s,%s,%s,%s,%s)
    """

    cursor.execute(
    query,
    (
        nama,
        kontak,
        alamat,
        catatan,
        produk_text,
        total_harga
    )
    )

    mysql.connection.commit()

    cursor.close()

    return jsonify({
        "message":
        "Pesanan berhasil"
    })

@app.route("/export-excel")
def export_excel():

    cursor = mysql.connection.cursor()

    cursor.execute("""
    SELECT
    id,
    nama,
    kontak,
    alamat,
    catatan,
    produk,
    total_harga,
    tanggal
    FROM pesanan
    """)

    data = cursor.fetchall()

    cursor.close()

    kolom = [
        "ID",
        "Nama",
        "Kontak",
        "Alamat",
        "Catatan",
        "Produk",
        "Total Harga",
        "Tanggal"
    ]

    df = pd.DataFrame(
        data,
        columns=kolom
    )

    nama_file = "data_pesanan.xlsx"

    df.to_excel(
        nama_file,
        index=False
    )

    return send_file(
        nama_file,
        as_attachment=True
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)