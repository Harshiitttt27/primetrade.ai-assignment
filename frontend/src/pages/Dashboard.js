import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  ToastContainer,
  toast
} from "react-toastify";

import API from "../api";

function Dashboard() {

  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);

  const [editId, setEditId] = useState(null);

  const [editTitle, setEditTitle] = useState("");

  const [editDescription, setEditDescription] = useState("");

  // FETCH TASKS

  const fetchTasks = async () => {

    try {

      const res = await API.get(
        "tasks/"
      );

      setTasks(res.data);

    } catch (err) {

      localStorage.removeItem("token");

      navigate("/");
    }
  };

  useEffect(() => {

    fetchTasks();

  }, []);

  // CREATE TASK

  const createTask = async () => {

    if (
      !title.trim() ||
      !description.trim()
    ) {

      toast.warning(
        "Please fill all fields"
      );

      return;
    }

    try {

      setLoading(true);

      await API.post(
        "tasks/",
        {
          title,
          description,
          completed: false
        }
      );

      setTitle("");

      setDescription("");

      fetchTasks();

      toast.success(
        "Task created successfully"
      );

    } catch (err) {

      toast.error(
        "Task creation failed"
      );

    } finally {

      setLoading(false);
    }
  };

  // UPDATE TASK

  const updateTask = async (id) => {

    if (
      !editTitle.trim() ||
      !editDescription.trim()
    ) {

      toast.warning(
        "Please fill all fields"
      );

      return;
    }

    try {

      await API.patch(
        `tasks/${id}/`,
        {
          title: editTitle,
          description: editDescription
        }
      );

      toast.success(
        "Task updated successfully"
      );

      setEditId(null);

      fetchTasks();

    } catch (err) {

      toast.error(
        "Update failed"
      );
    }
  };

  // DELETE TASK

  const deleteTask = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this task?"
      );

    if (!confirmDelete) return;

    try {

      await API.delete(
        `tasks/${id}/`
      );

      fetchTasks();

      toast.success(
        "Task deleted successfully"
      );

    } catch (err) {

      toast.error(
        "Delete failed"
      );
    }
  };

  // LOGOUT

  const logoutHandler = () => {

    localStorage.removeItem("token");

    toast.info(
      "Logged out successfully"
    );

    setTimeout(() => {

      navigate("/");

    }, 1000);
  };

  return (

    <div className="dashboard-container">

      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="dark"
      />

      {/* HEADER */}

      <div className="dashboard-header">

        <div>

          <h1>
            Task Dashboard
          </h1>

          <p
            style={{
              color: "#64748b",
              marginTop: "5px"
            }}
          >
            Manage your daily tasks
          </p>

        </div>

        <button
          className="logout-btn"
          onClick={logoutHandler}
        >
          Logout
        </button>

      </div>

      {/* CREATE TASK */}

      <div className="task-form">

        <h2
          style={{
            marginBottom: "20px",
            color: "#f97316"
          }}
        >
          Create New Task
        </h2>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <button
          className="btn"
          onClick={createTask}
          disabled={loading}
        >
          {
            loading
              ? "Creating..."
              : "Add Task"
          }
        </button>

      </div>

      {/* TASKS SECTION */}

      <h2
        style={{
          marginBottom: "20px",
          color: "#f97316"
        }}
      >
        Your Tasks
      </h2>

      <div className="tasks-grid">

        {
          tasks.length > 0 ? (

            tasks.map((task) => (

              <div
                className="task-card"
                key={task.id}
              >

                {
                  editId === task.id ? (

                    <>

                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) =>
                          setEditTitle(
                            e.target.value
                          )
                        }
                        className="edit-input"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(e) =>
                          setEditDescription(
                            e.target.value
                          )
                        }
                        className="edit-textarea"
                      />

                      <div className="task-actions">

                        <button
                          className="edit-btn"
                          onClick={() =>
                            updateTask(task.id)
                          }
                        >
                          Save
                        </button>

                        <button
                          className="cancel-btn"
                          onClick={() =>
                            setEditId(null)
                          }
                        >
                          Cancel
                        </button>

                      </div>

                    </>

                  ) : (

                    <>

                      <h3>
                        {task.title}
                      </h3>

                      <p>
                        {task.description}
                      </p>

                      <div className="task-actions">

                        <button
                          className="edit-btn"
                          onClick={() => {

                            setEditId(task.id);

                            setEditTitle(
                              task.title
                            );

                            setEditDescription(
                              task.description
                            );
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteTask(task.id)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </>
                  )
                }

              </div>
            ))

          ) : (

            <div
              style={{
                color: "#64748b",
                fontSize: "18px"
              }}
            >
              No tasks available
            </div>
          )
        }

      </div>

    </div>
  );
}

export default Dashboard;