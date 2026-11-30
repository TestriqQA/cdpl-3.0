import type { PortableTextInputProps } from 'sanity'
import { handleBlogPaste } from './tablePaste'

export function BlogContentInput(props: PortableTextInputProps) {
    return props.renderDefault({ ...props, onPaste: props.onPaste ?? handleBlogPaste })
}
