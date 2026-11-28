`useContext` reads the value from the **nearest provider above** the component, or the context's default value if there's none. Work out what each consumer reads.

Each entry of `nodes` is one of:

- `- - default CTX VALUE`: context `CTX`'s default value;
- `ID PARENT provider CTX VALUE`: a provider of `CTX` with `VALUE`;
- `ID PARENT consumer CTX`: a component reading `CTX`;
- `ID PARENT plain`: any other component.

`PARENT` is `-` for the root. A provider only provides to its descendants (not to itself), and only for its own context; providers of other contexts are skipped. A context with no default reads as `undefined`.

Output `ID=VALUE` for each consumer, in input order.
