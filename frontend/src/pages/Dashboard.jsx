// pages/Dashboard.js
import { useState } from "react";
import Send from "./Send";
import Inbox from "./Inbox";
import Sent from "./Sent";
import Navbar from "../components/Navbar";
import ChangePassword from "./ChangePassword";

export default function Dashboard() {
  const [tab, setTab] = useState("send");

  return (
    <div>
      <Navbar setTab={setTab} />

      {tab === "password" && <ChangePassword />}
      {tab === "send" && <Send />}
      {tab === "inbox" && <Inbox />}
      {tab === "sent" && <Sent />}
    </div>
  );
}