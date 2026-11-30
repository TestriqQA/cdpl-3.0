import { Box, Button, Card, Dialog, Flex, Stack, Text, TextInput } from '@sanity/ui'
import { useId, useState } from 'react'
import { isSafeHref } from '@/lib/table-cell-links'

export type CellLinkDraft = { text: string; href: string; editing: boolean }

type Props = {
    initial: CellLinkDraft
    onSave: (text: string, href: string) => void
    onRemove: () => void
    onClose: () => void
}

export function CellLinkDialog({ initial, onSave, onRemove, onClose }: Props) {
    const id = useId()
    const [text, setText] = useState(initial.text)
    const [href, setHref] = useState(initial.href)
    const url = href.trim()
    const valid = isSafeHref(url)
    const save = () => valid && onSave(text.trim() || url, url)

    return (
        <Dialog header={initial.editing ? 'Edit link' : 'Add link'} id={`${id}-link`} onClose={onClose} zOffset={1000} width={1}>
            <Card padding={4}>
                <Stack space={4}>
                    <Stack space={2}>
                        <Text size={1} weight="medium">
                            Text
                        </Text>
                        <TextInput
                            value={text}
                            placeholder="Shown in the table"
                            onChange={(e) => setText(e.currentTarget.value)}
                            onKeyDown={(e) => e.key === 'Enter' && save()}
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text size={1} weight="medium">
                            Link
                        </Text>
                        <TextInput
                            value={href}
                            placeholder="https://… or /blog/…"
                            autoFocus
                            customValidity={url && !valid ? 'Use a web address (https://…), a site path (/…), mailto: or tel:' : undefined}
                            onChange={(e) => setHref(e.currentTarget.value)}
                            onKeyDown={(e) => e.key === 'Enter' && save()}
                        />
                        {url && !valid && (
                            <Text size={1} muted>
                                Use a web address (https://…), a site path (/…), mailto: or tel:
                            </Text>
                        )}
                    </Stack>
                    <Flex gap={2} align="center">
                        {initial.editing && <Button text="Remove link" mode="bleed" tone="critical" onClick={onRemove} />}
                        <Box flex={1} />
                        <Button text="Cancel" mode="ghost" onClick={onClose} />
                        <Button text="Save" tone="primary" disabled={!valid} onClick={save} />
                    </Flex>
                </Stack>
            </Card>
        </Dialog>
    )
}
