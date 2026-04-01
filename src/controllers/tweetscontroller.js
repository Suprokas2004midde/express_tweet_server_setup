export const tweetcontroller = (req, res) => {
  return res.json({
    message: "Welcome to tweet router oof version 2.",
  });
};

export const tweetcontrollerId = (req, res) => {
  return res.json({
    message: `welcome to tweet router oof version 2 with id ${req.params.id}`,
  });
};

export const tweetcontrollerv1 = (req, res) => {
  return res.json({
    message: "Welcome to tweet router oof version 1.",
  });
};

export const tweetcontrollerIdv1 = (req, res) => {
  return res.json({
    message: `welcome to tweet router oof version 2 with id ${req.params.id}`,
  });
};