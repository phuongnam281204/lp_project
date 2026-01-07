interface LoadingProps {
  message?: string;
}

const Loading = ({ message = "Đang tải..." }: LoadingProps) => {
  return <div className="loading">{message}</div>;
};

export default Loading;
