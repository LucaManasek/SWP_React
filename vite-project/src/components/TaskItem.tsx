import React from 'react'
import style from '../modules/TaskItem.module.css'

type Props = { title: string; priority?: string }

export default function TaskItem({ title, priority = "Normal" }: Props) {
    const [isDone, setIsDone] = React.useState(false)
    return (
        <div className={style.taskItem}>
            <h3 className={style.title}>{title}</h3>
            <p className={style.priority}>{priority}</p>
            <button className={style.button} onClick={() => setIsDone(!isDone)}>
                {isDone ? 'Undo' : 'Complete'}
            </button>
        </div>
    )
}