import type { PortableTextInputProps } from 'sanity'
import { handleBlogPaste } from './tablePaste'

/** The blog body's input: Sanity's default editor plus table-aware paste. */
export function BlogContentInput(props: PortableTextInputProps) {
    return props.renderDefault({ ...props, onPaste: props.onPaste ?? handleBlogPaste })
}
