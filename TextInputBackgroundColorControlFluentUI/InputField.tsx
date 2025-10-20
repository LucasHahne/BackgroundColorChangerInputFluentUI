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
        }}
      >
        <Input
          id={inputId}
          value={text}
          appearance="underline"
          onChange={handleChange}
          style={{ width: "100%", minWidth: "100%", display: "flex" }}
          input={{ style: { color: props.textColor } }}
        />
      </div>
    </FluentProvider>
  );
};
