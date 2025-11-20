import { useState } from "react";
import "./Spamham.css";
import "bootstrap/dist/css/bootstrap.min.css";
import ProgressBar from "react-bootstrap/ProgressBar";

function SpamHamClassifier() {
  const [emailText, setEmailText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([
    {
      id: 1,
      message: "Ejemplo de mensaje",
      prediction: "HAM",
      date: "2025-11-16",
    },
  ]);

  const handleAnalyze = async () => {
    if (!emailText.trim()) return;

    setIsAnalyzing(true);
    setProgress(45);

    setTimeout(() => setProgress(100), 400);

    try {
      const response = await fetch("http://127.0.0.1:8000/score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: emailText }),
      });

      if (!response.ok) throw new Error("Error al conectarse con el servidor.");

      const data = await response.json();
      const isSpam = data.prediction.toUpperCase() === "SPAM";

      const newResult = {
        type: isSpam ? "SPAM" : "HAM",
        variant: isSpam ? "danger" : "success",
      };

      setResult(newResult);

      setHistory([
        {
          id: history.length + 1,
          message: emailText.substring(0, 50) + "",
          prediction: newResult.type,
          date: new Date().toLocaleDateString() + "|" + new Date().toLocaleTimeString().slice(0, -3),
        },
        ...history,
      ]);

      setProgress(100);

      setTimeout(() => {
        setIsAnalyzing(false);
        setProgress(0);
      }, 900);
    } catch (error) {
      console.error(error);
      alert("Hubo un error analizando el correo.");
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  return (
    <div className="spamham-container">
      <header className="spamham-header">
        <h1 className="spamham-title">SPAM or HAM AI Model</h1>
        <div className="spamham-underline"></div>
      </header>

      <p className="spamham-description" style={{ textIndent: "40px" }}>
        Modelo de inteligencia artificial diseñado para analizar correos
        electrónicos y clasificarlos automáticamente como <strong>SPAM</strong>{" "}
        o <strong>HAM</strong>. Su objetivo es mejorar la seguridad, detectar
        mensajes maliciosos y reducir el correo no deseado.
      </p>

      <div className="spamham-body">
        <div className="spamham-form">
          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">
              Ingresa el mensaje
            </label>
            <textarea
              id="emailInput"
              className="form-control"
              rows={4}
              value={emailText}
              onChange={(e) => setEmailText(e.target.value)}
              placeholder="Escribe el contenido del email aquí..."
            />
          </div>

          <button
            className="btn btn-success mb-3"
            onClick={handleAnalyze}
            disabled={isAnalyzing || !emailText.trim()}
          >
            {isAnalyzing ? "Analizando..." : "Analizar Email"}
          </button>

          {isAnalyzing && (
            <div className="mb-3">
              <ProgressBar animated now={progress} label={`${progress}%`} />
            </div>
          )}

          {result && (
            <div className={`alert alert-${result.variant} mb-3`} role="alert">
              <strong>Resultado:</strong> Este correo ha sido clasificado como{" "}
              <strong>{result.type}</strong>
            </div>
          )}

          <hr />

          <h5 className="mb-3">Historial de Análisis</h5>
          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Mensaje</th>
                  <th>Predicción</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {history?.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.message}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          item.prediction === "SPAM" ? "danger" : "success"
                        }`}
                      >
                        {item.prediction}
                      </span>
                    </td>
                    <td>{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpamHamClassifier;
