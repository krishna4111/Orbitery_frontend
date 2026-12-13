import KanbanCard from "./KanbanCard";

const KanbanColumn = ({ title }) => {
  return (
    <div>
      <div>
        <h3>{title}</h3>
      </div>
      <KanbanCard />
    </div>
  );
};

export default KanbanColumn;
