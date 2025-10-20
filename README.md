# Text Input Color Changer Control

A PCF control for Model-Driven Apps that provides a customizable text input field with dynamic background and text colors using Fluent UI.

## Features

- Dynamic background and text colors
- Two-way data binding with Dataverse
- Supports RGB(A), HEX, and HSL color formats
- Built with React and Fluent UI 9

## Properties

| Property               | Required | Description                                          |
| ---------------------- | -------- | ---------------------------------------------------- |
| `textInput`            | Yes      | Dataverse column to bind (e.g., name, description)   |
| `backgroundColorValue` | Yes      | Background color (e.g., `#FF5733`, `rgb(255,87,51)`) |
| `textColorValue`       | No       | Text color (e.g., `#FFFFFF`, `rgba(0,0,0,0.8)`)      |

## Color Formats

```
HEX:  #FF5733
RGB:  rgb(255, 87, 51)
RGBA: rgba(255, 87, 51, 0.8)
HSL:  hsl(9, 100%, 60%)
```

## License

This PCF is licensed with an MIT License
