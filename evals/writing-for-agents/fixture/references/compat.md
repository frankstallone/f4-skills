R1 Removing a response field or narrowing an allowed response enum is breaking even for optional fields. Consumers relying on removed data must adapt.
R2 A dropped path is breaking unless a maintained alias forwards requests for the old path with the same response shape. Such forwarding is compatible.
R3 Client-only changes with identical public schemas are compatible.
