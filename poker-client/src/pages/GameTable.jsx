import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import { mockSocket as socket } from "../mockSocket";
import "./PokerTable.css";

const positions = [
  { top: "5%", left: "50%", transform: "translate(-50%, -50%)" },
  { top: "20%", left: "85%", transform: "translate(-50%, -50%)" },
  { top: "75%", left: "85%", transform: "translate(-50%, -50%)" },
  { top: "95%", left: "50%", transform: "translate(-50%, -50%)" },
  { top: "75%", left: "15%", transform: "translate(-50%, -50%)" },
  { top: "20%", left: "15%", transform: "translate(-50%, -50%)" },
];

export default function GameTable() {
  const [players, setPlayers] = useState([]);
  const [communityCards, setCommunityCards] = useState([]);
  const [pot, setPot] = useState(0);
  const [status, setStatus] = useState("");
  const [stage, setStage] = useState("preflop");
  const [currentTurn, setCurrentTurn] = useState("");

  useEffect(() => {
    socket.emit("join", { username: "You" });

    socket.on("game_update", (data) => {
      if (data.players) setPlayers(data.players);
      if (data.communityCards) setCommunityCards(data.communityCards);
      if (data.pot !== undefined) setPot(data.pot);
      if (data.lastAction !== undefined) setStatus(data.lastAction);
      if (data.stage) setStage(data.stage);
      if (data.currentTurn) setCurrentTurn(data.currentTurn);
    });

    return () => socket.off("game_update");
  }, []);

  const handleRaise = () => {
    if (currentTurn !== "You") return;
    socket.emit("player_action", {
      username: "You",
      action: "raise",
      amount: 100,
    });
  };

  return (
    <div className="page-wrapper">
      <div className="table">
        {/* Community Cards */}
        <div className="center-area">
          <div style={{ display: "flex", gap: "6px" }}>
            {communityCards.map(([rank, suit], i) => (
              <Card key={i} rank={rank} suit={suit} />
            ))}
          </div>
        </div>

        {/* Players */}
        {players.map((player, i) => (
          <div
            className="player"
            key={i}
            style={positions[i % positions.length]}
          >
            <div>{player.name}</div>
            <div>💰 {player.chips}</div>
            <div
              style={{ display: "flex", gap: "4px", justifyContent: "center" }}
            >
              {player.cards?.map(([rank, suit], j) => (
                <Card
                  key={j}
                  rank={rank}
                  suit={suit}
                  faceDown={player.name !== "You"}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 🎯 New Action Panel BELOW the table */}
      <div className="action-panel">
        <div style={{ color: "white" }}>Stage: {stage.toUpperCase()}</div>
        <div style={{ color: "#ffa726", fontWeight: "bold" }}>
          {currentTurn === "You" ? "Your Turn" : `${currentTurn}'s Turn`}
        </div>
        <div style={{ color: "white" }}>🪙 Pot: ${pot}</div>
        <div style={{ color: "lightgreen", marginTop: "4px" }}>{status}</div>
        <button
          onClick={handleRaise}
          disabled={currentTurn !== "You"}
          style={{
            marginTop: "10px",
            opacity: currentTurn !== "You" ? 0.5 : 1,
            cursor: currentTurn !== "You" ? "not-allowed" : "pointer",
          }}
        >
          Raise $100
        </button>
      </div>
    </div>
  );

}
