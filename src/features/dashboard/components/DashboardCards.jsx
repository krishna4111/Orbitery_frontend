const DashboardCards = ({ dashboardData }) => {
  const {
    backlogTaskCount,
    closedTaskCount,
    inProgressTaskCount,
    reviewTaskCount,
    todoTasksCount,
  } = dashboardData;
  return (
    <div className=" flex justify-between my-4">
      <div className="inline-flex border-2 border-slate-500 rounded-2xl p-10">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">TODO</span>
          <span className="text-2xl font-bold text-center">
            {todoTasksCount}
          </span>
        </div>
      </div>
      <div className="inline-flex border-2 border-slate-500 rounded-2xl p-10">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">INPROGRESS</span>
          <span className="text-2xl font-bold text-center">
            {inProgressTaskCount}
          </span>
        </div>
      </div>
      <div className="inline-flex border-2 border-slate-500 rounded-2xl p-10">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">REVIEW</span>
          <span className="text-2xl font-bold text-center">
            {reviewTaskCount}
          </span>
        </div>
      </div>
      <div className="inline-flex border-2 border-slate-500 rounded-2xl p-10">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">CLOSED</span>
          <span className="text-2xl font-bold text-center">
            {closedTaskCount}
          </span>
        </div>
      </div>
      <div className="inline-flex border-2 border-slate-500 rounded-2xl p-10">
        <div className="flex flex-col">
          <span className="text-2xl font-bold">BACKLOG</span>
          <span className="text-2xl font-bold text-center">
            {backlogTaskCount || 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
