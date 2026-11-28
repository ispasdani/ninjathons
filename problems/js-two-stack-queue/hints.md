## Hint

Push new elements onto an *inbox* stack. To dequeue, pop from an *outbox* stack, and only when the outbox is empty, pour the whole inbox into it (which reverses the order).

## Hint

Each element moves between the stacks at most once, so the total work stays linear.
