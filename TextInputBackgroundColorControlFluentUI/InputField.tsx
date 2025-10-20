import * as React from "react";
import {
  makeStyles,
  useId,
  Input,
  FluentProvider,
  Theme,
} from "@fluentui/react-components";

const useStyles = makeStyles({
  root: {
    width: "100% !important",
    display: "flex",
    borderRadius: "4px",
  },
  input: {
    width: "100%",
    "& input": {
      // Target the actual input element
      color: "inherit !important", // Use !important to override Fluent UI styles
    },
  },
});

export interface IInputFieldProps {
  text: string;
  backgroundColor?: string;
  textColor?: string;
  theme: Theme;
  onTextChange?: (newText: string) => void;
}

export const InputField: React.FC<IInputFieldProps> = (props) => {
  const inputId = useId("input");
  const [text, setText] = React.useState(props.text);
  const styles = useStyles();

  // Update local state when props change
  React.useEffect(() => {
    setText(props.text);
  }, [props.text]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setText(newValue);

    // Notify parent component of change
    if (props.onTextChange) {
      props.onTextChange(newValue);
    }
  };

  return (
    <FluentProvider style={{ width: "100%" }} theme={props.theme}>
      <div
        className={styles.root}
        style={{
          backgroundColor: props.backgroundColor,
          color: props.textColor,
        }}
      >
        <Input
          id={inputId}
          value={text}
          appearance="underline"
          onChange={handleChange}
          className={styles.input}
        />
      </div>
    </FluentProvider>
  );
};
