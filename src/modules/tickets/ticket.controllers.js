import Ticket from './ticket.model.js'
import mongoose from "mongoose";

export const createTicket = async (req, res) => {
    try{
        const {subject, description} = req.body

        if(!subject || !description){
            return res.status(400).json({
                success: false,
                message:"Subject and Description are both required"
            });
        }
        const ticket = await Ticket.create({
            owner: req.user.id,
            subject,
            description,
        });
        return res.status(201).json({
            success: true,
            data:ticket
        });
    } catch(error) {
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to create ticket"
        });
    }

};

export const getMyTicket = async (req, res) => {
    try{
        const tickets = await Ticket.find({owner:req.user.id}).sort({createdAt: -1});
        return res.status(200).json({
            success: true,
            count:tickets.length,
            data:tickets,
        })
    }catch (error){
        return res.status(400).json({
            success: false,
            message: error.message || "Failed to get ticket"
        })
    }
}

export const getTicketById = async (req, res) => {
    try{
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({success: false, message: "Invalid ticket Id"})

        const ticket = await Ticket.findById(id).populate("owner", "name email");
        if(!ticket) return res.status(404).json({success: false, message: "Ticket not found"});

        const ownerId= ticket.owner?._id?.toString();
        const isOwner = ownerId !== undefined && ownerId === req.user.id;
        const isAdmin = req.user.role === "admin";
        if(!isOwner && !isAdmin) return res.status(403).json({success:false, message: "Forbidden: You can not view this ticket"});

        return res.status(200).json({success:true, data: ticket});
    }catch (error) {
       return res.status(500).json({success:false, message: error.message || "Failed to get ticket"});
    }
}

export const getAllTicket = async (req, res) => {
    try{
        
        if(req.user.role.trim() != "admin"){  return res.status(403).json({success:false, message:"Forbidden: For admins only"});}

        const filter = {};
        if(req.query.status) filter.status = req.query.status;

        const tickets = await Ticket.find(filter).populate("owner", "name email").sort({createdAt: -1});
return res.status(200).json({
    success:true,
    count: tickets.length,
    data:tickets
});
    }catch(error){
        return res.status(500).json({
            success:false,
            message: error.message || "Failed to fetch tickets"
        });
    }
};