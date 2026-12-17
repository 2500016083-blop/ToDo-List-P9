import "./App.css";

function App() {
  const profil = {
    nama: "Budi Santoso",
    nim: "2024001",
    prodi: "Sistem Informasi",
    semester: 5,
    hobi: ["Coding", "Membaca", "Bermain Game"],
  };

  return (
    <div className="profil-container">
      {/* Header Profil */}
      <div className="profil-header">
        <div className="avatar">{profil.nama.charAt(0)}</div>
        <h1>{profil.nama}</h1>
        <p className="nim">NIM: {profil.nim}</p>
      </div>

      {/* Info Detail */}
      <div className="profil-info">
        <h2>Informasi Mahasiswa</h2>
        <table>
          <tbody>
            <tr>
              <td>
                <strong>Program Studi</strong>
              </td>
              <td>: {profil.prodi}</td>
            </tr>
            <tr>
              <td>
                <strong>Semester</strong>
              </td>
              <td>: {profil.semester}</td>
            </tr>
            <tr>
              <td>
                <strong>Status</strong>
              </td>
              <td>
                : {profil.semester <= 4 ? "Mahasiswa Baru" : "Mahasiswa Senior"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Daftar Hobi */}
      <div className="profil-hobi">
        <h2>Hobi</h2>
        <ul>
          {profil.hobi.map((h, index) => (
            <li key={index}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
