import { Button } from "../button/button";
import { useStateManager } from "../../state-manager";
import { updateTodo, createTodo, deleteTodo } from "../../api/api";
import styles from "./todo.module.css";
import { NEW_TODO_ID } from "../../constants/new-todo-id";

export const Todo = ({ id, title, completed }) => {
  const {
    state: {
      editingTodo: { id: editingTodoId, title: editingTodoTitle },
      options: { isLoading },
    },
    updateState,
  } = useStateManager();

  const isEditing = id === editingTodoId;


  const onEdit = () => {
    updateState({ editingTodo: { id, title } });
  };

  const onTitleChange = ({ target }) => {
    updateState({ editingTodo: { title: target.value } });
  };

  const onCompletedChange = ({ target: { checked } }) => {
    updateState({ options: { isLoading: true } });

    updateTodo({ id, completed: checked }).then(() => {
      updateState({
        todos: [{ id, completed: checked }],
        options: { isLoading: false },
      });
    });
  };

  const onNewTodoSave = () =>
    createTodo({ title: editingTodoTitle, completed }).then((todo) => {
      updateState({
        todos: [{ id: NEW_TODO_ID }, todo],
        options: { isLoading: false },
      });
    });

  const onEditingTodoSave = () =>
    updateTodo({ id, title: editingTodoTitle }).then(() => {
      updateState({
        todos: [{ id, title: editingTodoTitle }],
        editingTodo: { id: null },
        options: { isLoading: false },
      });
    });

  const onSave = () => {
    updateState({ options: { isLoading: true } });

    if (id === NEW_TODO_ID) {
      onNewTodoSave();
    } else {
      onEditingTodoSave();
    }
  };

  const onRemove = () => {
	updateState({ options: { isLoading: true } });
    deleteTodo(id).then(() =>
      updateState({ todos: [{ id }], options: { isLoading: false } }),
    );
  };

  return (
    <div className={styles.todo}>
      <input
        className={styles.checkbox}
        type="checkbox"
        disabled={isEditing || isLoading}
        checked={completed}
        onChange={onCompletedChange}
      />
      <div className={styles.title}>
        {isEditing ? (
          <input
            type="text"
            autoFocus={true}
			disabled={isLoading}
            value={editingTodoTitle}
            onChange={onTitleChange}
          />
        ) : (
          <div onClick={onEdit}>{title}</div>
        )}
      </div>
      <div>
        {isEditing ? (
          <Button onClick={onSave}>✎</Button>
        ) : (
          <Button onClick={onRemove}>✖</Button>
        )}
      </div>
    </div>
  );
};
