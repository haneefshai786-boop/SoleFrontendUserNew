import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axiosConfig";

export default function Vendors() {
  const { folderId } = useParams();
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    API.get(`/vendors/folder/${folderId}`)
      .then(res => setVendors(res.data))
      .catch(err => console.error(err));
  }, [folderId]);

  if (!vendors.length) {
    return <p style={{ padding: 20 }}>No vendors found</p>;
  }

  return (
    <div style={{ padding: 12 }}>
      <h2 style={{ marginBottom: 12 }}>Stores</h2>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 12
        }}
      >
        {vendors.map(vendor => (
          <Link
            key={vendor._id}
            to={`/categories/${vendor._id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: 20,
                textAlign: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}
            >
              {/* ICON */}
              <div
                style={{
                  height: 60,
                  width: 60,
                  margin: "0 auto 10px",
                  borderRadius: "50%",
                  background: "#e6f7ec",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26
                }}
              >
                🏪
              </div>

              <h4 style={{ margin: 0 }}>{vendor.name}</h4>
              <p style={{ fontSize: 12, color: "#1fa463", marginTop: 4 }}>
                Open now
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
