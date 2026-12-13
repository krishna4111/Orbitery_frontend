import KanbanColumn from "./KanbanColumn";
import { KANBAN_COLUMNS } from "../../utils/constant";

const Kanban = () => {
  return (
    <div>
      {KANBAN_COLUMNS.map((column) => {
        return <KanbanColumn key={column} title={column} />;
      })}
    </div>
  );
};

export default Kanban;
