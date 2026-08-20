import { useState, useEffect } from 'react'
import { getAllEntries } from '../services/entriesService'

function MyEntries() {
    const [entries, setEntries] = useState([])

    useEffect(() => {
        async function loadEntries() {
            const entries = await getAllEntries()
            setEntries(entries)
        }

        loadEntries()
    }, [])

    if (entries.length === 0) {
        return (
            <div>
                <h1>No entries found</h1>
            </div>
        )
    }

    return (
        <div>
            {entries.map(entry => (
                <div key={entry._id}>
                    <h2>{entry.title}</h2>
                    <p>{entry.entryBody}</p>
                    <hr />
                </div>
            ))}
        </div>
    )
}

export default MyEntries