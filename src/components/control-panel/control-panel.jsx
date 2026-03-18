
import { Button } from "../button/button";
import { Search } from "./components/search/search";
import { Sorting } from "./components/sorting/sorting";
import { NEW_TODO_ID } from "../../constants/new-todo-id";
import { useStateManager } from "../../state-manager";
import styles from "./control-panel.module.css";

export const ControlPanel = () => {
  const { updateState } = useStateManager();

  const onTodoAdd = () => {
    updateState({
      todos: [
        {
          id: NEW_TODO_ID,
          title: "",
          completed: false,
        },
      ],
      editingTodo: {
        id: NEW_TODO_ID,
        title: "",
      },
    });
  };

  return (
    <div className={styles.controlPanel}>
      <Search />
      <Sorting />
      <Button onClick={onTodoAdd}>✚</Button>
    </div>
  );
};
