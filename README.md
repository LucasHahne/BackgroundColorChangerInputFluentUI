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

## Example

You will just have to add the control to your model driven app text input control and apply your colors. 
After that you should be able to see your form like that:

<img width="320" height="102" alt="image" src="https://github.com/user-attachments/assets/a176e635-f000-4f53-8bd0-369721282761" />

## Solutions

A managed and an unmanaged solution can be found here:
https://github.com/LucasHahne/BackgroundColorChangerInputFluentUI/tree/main/Solutions

## License

This PCF is licensed with an MIT License
