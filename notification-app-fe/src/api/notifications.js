export async function fetchNotifications() {
  return {
    notifications: [
      {
        ID: "1",
        Type: "Placement",
        Message: "CSX Corporation hiring",
        Timestamp: "2026-04-22 17:51:18",
      },
      {
        ID: "2",
        Type: "Result",
        Message: "Mid-sem result announced",
        Timestamp: "2026-04-22 17:51:30",
      },
      {
        ID: "3",
        Type: "Event",
        Message: "Farewell event tomorrow",
        Timestamp: "2026-04-22 17:51:06",
      },
    ],
  };
}