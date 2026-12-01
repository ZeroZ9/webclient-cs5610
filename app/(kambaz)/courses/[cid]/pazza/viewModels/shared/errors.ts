// the server's { message } when there is one, so the user sees why it failed
export const errorMessage = (error: unknown) => {
  const message = (error as { response?: { data?: { message?: string } } })
    ?.response?.data?.message;
  return message ?? "Something went wrong, please try again.";
};

// run a server call, show an alert if it fails; true when it worked
export async function tryOrAlert(action: () => Promise<unknown>) {
  try {
    await action();
    return true;
  } catch (error) {
    window.alert(errorMessage(error));
    return false;
  }
}
