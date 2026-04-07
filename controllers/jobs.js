const getAllJobs = async (req, res)=>{
    res.send('Get all jobs')
}

const getJob = async (req, res)=>{
    res.send('Get a job')
}

const createJob = async (req, res)=>{
    res.json(req.user)
}

const updateJob = async (req, res)=>{
    res.send ('update a new job')
}

const deleteJob = async (req, res)=>{
    res.send('delete a job')
}

module.exports ={getAllJobs,getJob,createJob,updateJob,deleteJob}