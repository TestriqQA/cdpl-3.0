import { type Editor, useEditor } from '@portabletext/editor'
import { Component, type ReactNode, useEffect } from 'react'

class EditorBoundary extends Component<{ children: ReactNode }, { missing: boolean }> {
    state = { missing: false }

    static getDerivedStateFromError() {
        return { missing: true }
    }

    render() {
        return this.state.missing ? null : this.props.children
    }
}

function EditorProbe({ onEditor }: { onEditor: (editor: Editor) => void }) {
    const editor = useEditor()
    useEffect(() => onEditor(editor), [editor, onEditor])
    return null
}

/**
 * Hands the surrounding Portable Text editor to `onEditor`. The table pop-up
 * renders inside the blog body's editor, so this normally finds it; when the
 * input is shown anywhere else, `useEditor` throws, the boundary swallows it
 * and `onEditor` is never called, so the input keeps its direct-save fallback.
 */
export function EditorBridge({ onEditor }: { onEditor: (editor: Editor) => void }) {
    return (
        <EditorBoundary>
            <EditorProbe onEditor={onEditor} />
        </EditorBoundary>
    )
}
