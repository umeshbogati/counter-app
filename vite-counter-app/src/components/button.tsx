
interface ButtonProps {
    text: string;
    onclick: () => void;
}
export const Button = ({ text, onclick }: ButtonProps) => {
    return <button onClick={onclick}>{text}</button>;    
}
                                                                                                                                                                                                                                                                                                                                                                                      



